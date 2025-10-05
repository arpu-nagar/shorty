const express = require('express');
const mongoose = require('mongoose');
const crypto = require('crypto');
const path = require('path');

const app = express();

// Middleware
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection
const MONGO_URL =
	process.env.MONGO_URL || 'mongodb://localhost:27017/urlshortener';
mongoose
	.connect(MONGO_URL)
	.then(() => console.log('✓ MongoDB connected'))
	.catch((err) => console.error('MongoDB connection error:', err));

// URL Schema
const urlSchema = new mongoose.Schema({
	shortCode: {
		type: String,
		unique: true,
		required: true,
		index: true,
	},
	longUrl: {
		type: String,
		required: true,
	},
	clicks: {
		type: Number,
		default: 0,
	},
	createdAt: {
		type: Date,
		default: Date.now,
		expires: 7776000, // Auto-delete after 90 days
	},
});

const Url = mongoose.model('Url', urlSchema);

// API Routes

// Create short URL
app.post('/api/shorten', async (req, res) => {
	try {
		const { url, customCode } = req.body;

		if (!url) {
			return res.status(400).json({ error: 'URL is required' });
		}

		// Validate URL format
		try {
			new URL(url);
		} catch (e) {
			return res.status(400).json({ error: 'Invalid URL format' });
		}

		let shortCode;

		if (customCode) {
			// Check if custom code is available
			const existing = await Url.findOne({ shortCode: customCode });
			if (existing) {
				return res.status(409).json({ error: 'Custom code already taken' });
			}
			shortCode = customCode;
		} else {
			// Generate random short code
			shortCode = crypto.randomBytes(4).toString('base64url').slice(0, 6);
		}

		const newUrl = await Url.create({
			shortCode,
			longUrl: url,
		});

		const baseUrl =
			process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;

		res.json({
			shortUrl: `${baseUrl}/${shortCode}`,
			shortCode: shortCode,
		});
	} catch (error) {
		console.error('Error creating short URL:', error);
		res.status(500).json({ error: 'Server error' });
	}
});

// Get URL stats (optional)
app.get('/api/stats/:code', async (req, res) => {
	try {
		const url = await Url.findOne({ shortCode: req.params.code });

		if (!url) {
			return res.status(404).json({ error: 'URL not found' });
		}

		res.json({
			shortCode: url.shortCode,
			longUrl: url.longUrl,
			clicks: url.clicks,
			createdAt: url.createdAt,
		});
	} catch (error) {
		res.status(500).json({ error: 'Server error' });
	}
});

// Redirect to long URL
app.get('/:code', async (req, res) => {
	try {
		const url = await Url.findOneAndUpdate(
			{ shortCode: req.params.code },
			{ $inc: { clicks: 1 } },
			{ new: true }
		);

		if (!url) {
			return res
				.status(404)
				.sendFile(path.join(__dirname, 'public', '404.html'));
		}

		res.redirect(url.longUrl);
	} catch (error) {
		console.error('Error redirecting:', error);
		res.status(500).send('Server error');
	}
});

// Health check
app.get('/api/health', (req, res) => {
	res.json({ status: 'ok', timestamp: new Date() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log(`✓ Server running on port ${PORT}`);
});
