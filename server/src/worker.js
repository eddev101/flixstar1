import { httpServerHandler } from 'cloudflare:node';
import app from './index.js';

// Cloudflare Workers runs Express through its Node HTTP compatibility layer.
app.listen(3000);

export default httpServerHandler({ port: 3000 });
