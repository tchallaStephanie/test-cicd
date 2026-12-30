import { pino } from 'pino';

const level = process.env.LOG_LEVEL ?? 'info';
const isDev =
	process.env.NODE_ENV === 'development' ||
	process.env.NODE_ENV === 'prod_sandbox';

export const logger = pino({
	level,
	redact: [
		'req.headers.authorization',
		'req.headers.cookie',
		'res.headers["set-cookie"]',
	],
	transport: {
		targets: [
			// fichier
			{
				target: 'pino-roll',
				level,
				options: {
					file: './logs/app',
					frequency: 'daily',
					size: '10m', // nouveau fichier aussi au-delà de 10 Mo
					limit: { count: 14 }, // anciens fichiers conservés
					mkdir: true,
				},
			},
			// console (destination 1 pour stdout)
			{
				target: isDev ? 'pino-pretty' : 'pino/file',
				level,
				options: { destination: 1 },
			},
		],
	},
});
