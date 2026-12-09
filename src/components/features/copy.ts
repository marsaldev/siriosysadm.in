// Copy of the features page, both locales side by side so they stay in step. The page title and
// description live in the frontmatter of features.mdx. Category ids are the same in both locales,
// so an anchor like /features/#backups works in either.

type Item = { title: string; text: string; link?: string; anchor?: string; more?: string };
type Category = {
	id: string;
	title: string;
	summary: string;
	link?: string;
	anchor?: string;
	more?: string;
	/** A screenshot of the panel: src/assets/screenshots/<name>-<theme>-<locale>.png. The label names
	 * it in the home page's carousel. */
	shot?: { name: string; label: string; alt: string; caption: string };
	items: Item[];
};

/** How well a panel covers a row: nothing for a plain description, otherwise ● native, ◐ partial
 * (an extension or a module), ○ not what it is for. */
type Mark = '' | 'full' | 'part' | 'none';
type Cell = [Mark, string];
type Compare = {
	id: string;
	title: string;
	summary: string;
	/** Panels, Sirio first. */
	columns: string[];
	rows: { label: string; cells: Cell[] }[];
	legend: { full: string; part: string; none: string };
	how: string;
	/** When the other panels' cells were last checked against their documentation: the cells go
	 * stale as they release, so bump this with every check. */
	verified: string;
};

export const features: Record<
	'en' | 'it',
	{ lead: string; index: string; count: string; categories: Category[]; compare: Compare }
> = {
	en: {
		lead: 'Everything Sirio does, in one place. Each section links to the documentation that explains it in depth.',
		index: 'Sections',
		count: 'features',
		categories: [
			{
				id: 'docker',
				title: 'Docker',
				summary: 'The containers on the host and everything around them, without opening a terminal.',
				link: 'image-updates',
				more: 'Image updates',
				shot: {
					name: 'container',
					label: 'Docker',
					alt: 'The blog-web container: CPU, memory, network and disk, with its access log streaming live, and the tabs for the terminal, configuration and environment.',
					caption: 'A container’s page: live stats and logs, a terminal, its configuration.',
				},
				items: [
					{
						title: 'The host at a glance',
						text: 'CPU, memory, disk and uptime of the machine, every container drawn as a star and linked to the others of its Compose project, and the latest deploys.',
					},
					{
						title: 'Containers',
						text: 'Grouped by site, with the shared ones apart. Start, stop, restart, pause, resume and remove. Each one shows its image, state, health, addresses and published ports.',
					},
					{
						title: 'Create a container',
						text: 'From any image, with ports, environment, volumes and how long Docker waits for it to stop. Ports are bound to localhost unless you say otherwise, with a warning when one goes public.',
					},
					{
						title: 'Live logs and stats',
						text: 'Logs stream as they’re written, CPU, memory, network and disk refresh live, and the full configuration and mounts are a tab away.',
					},
					{
						title: 'A terminal in the browser',
						text: 'A shell inside any running container, straight from the panel.',
					},
					{
						title: 'Environment and port overrides',
						text: 'Add or change environment variables and host ports on a container. They’re reapplied after every deploy, and on a Compose service removing one brings back the compose value.',
					},
					{
						title: 'Clear the logs',
						text: 'Empty a container’s log files: Sirio stops it, clears them and starts it again.',
					},
					{
						title: 'No silent losses',
						text: 'Before recreating a container, Sirio looks for files changed inside it and lists them, since recreating would throw them away.',
					},
					{
						title: 'Images, volumes and networks',
						text: 'Pull images with live progress, remove and prune them and see the space they take; create and remove volumes and networks, with the ones in use marked.',
					},
					{
						title: 'Image updates',
						text: 'Every six hours Sirio asks the registry whether a container’s tag now points to a newer image, and updates it on request, after a backup of its site if you like. Containers a pipeline deploys are left to that pipeline.',
					},
					{
						title: 'Docker installed for you',
						text: 'If Docker is missing, the first-run wizard installs it from Docker’s official repository, or from the distribution’s own package.',
					},
				],
			},
			{
				id: 'sites',
				title: 'Sites, domains and HTTPS',
				summary: 'A site groups domains, containers, pipelines, backups and SFTP. A managed Caddy proxy puts it online.',
				link: 'domains',
				more: 'Domains and sites',
				shot: {
					name: 'site',
					label: 'Sites',
					alt: 'The shop site: two domains with HTTPS, a public route and an /admin route protected by the Staff access list, with the list’s two users.',
					caption: 'A site: its domains, its routes and the access lists that guard them.',
				},
				items: [
					{
						title: 'Sites',
						text: 'One place per project: its domains and routes, its containers, the pipelines that deploy it, its backup plans and its SFTP server.',
					},
					{
						title: 'Automatic HTTPS',
						text: 'Certificates are obtained and renewed on their own. A domain can also use an internal certificate, or plain HTTP.',
					},
					{
						title: 'Routes',
						text: 'Send a domain, or one of its paths, to a container or to any host and port. A domain can have many routes, a container many domains.',
					},
					{
						title: 'Checked before it goes live',
						text: 'Caddy validates every change before it’s applied, and a refused one is rolled back, so a bad domain never takes the other sites down. The proxy is reconciled after each deploy and every minute.',
					},
					{
						title: 'DNS check',
						text: 'See whether a domain already points to the server before waiting for its certificate.',
					},
					{
						title: 'The panel on its own domain',
						text: 'Serve Sirio itself through the proxy, with HTTPS on its own domain, on 443 or on another port.',
						link: 'domains',
						anchor: 'exposing-the-panel-itself',
						more: 'Exposing the panel',
					},
					{
						title: 'The generated config, in sight',
						text: 'The Caddyfile Sirio wrote is shown as it is, together with the last error when a change was refused.',
					},
					{
						title: 'Container ownership',
						text: 'A container belongs to one site or is shared between sites, which decides who may manage it and what each site backs up.',
					},
				],
			},
			{
				id: 'access',
				title: 'Password-protected routes',
				summary: 'HTTP authentication in front of any route, without touching the application behind it.',
				link: 'domains',
				anchor: 'password-protected-routes',
				more: 'Password-protected routes',
				items: [
					{
						title: 'Access lists',
						text: 'Lists of visitors per site, each with their own password, stored only as bcrypt hashes. One list can protect any number of routes.',
					},
					{
						title: 'Basic auth at the proxy',
						text: 'The browser asks for credentials before a request reaches the container, and the credentials are stripped before it does.',
					},
					{
						title: 'Fails closed',
						text: 'A list left empty or gone answers 403: a protected route never turns public by accident. A list in use can’t be deleted.',
					},
					{
						title: 'Import from .htpasswd',
						text: 'Paste or pick an Apache .htpasswd file to bring existing users over, or have Sirio generate a strong password.',
					},
				],
			},
			{
				id: 'pipelines',
				title: 'Repositories and pipelines',
				summary: 'From git push to running containers, every step logged.',
				link: 'pipeline',
				more: 'Pipelines',
				shot: {
					name: 'run',
					label: 'Pipelines',
					alt: 'A successful run of the Deploy API pipeline: commit, duration and trigger, and the end of its log, from the Docker build to the container being replaced.',
					caption: 'A pipeline run, with its full log.',
				},
				items: [
					{
						title: 'Repositories',
						text: 'Public, with an HTTPS token, or with an SSH deploy key. Tokens and keys are encrypted and never shown again.',
					},
					{
						title: 'Build and deploy steps',
						text: 'A build phase and a deploy phase made of shell commands, Docker builds, Compose commands, container restarts and backups.',
					},
					{
						title: 'Detected from Compose',
						text: 'Sirio finds the compose file in the repository and proposes the deploy step for you to review.',
					},
					{
						title: 'Webhooks',
						text: 'Deploy on a push to a branch or on a new tag, from GitHub, GitLab or Gitea. Each request is verified by its HMAC signature; the secret is shown once and can be rotated.',
					},
					{
						title: 'Manual runs and rollbacks',
						text: 'Start a pipeline by hand on any branch, picked from the repository’s own list, or on a tag or commit; interrupt a run, and run an older one again to roll back.',
					},
					{
						title: 'Live logs and history',
						text: 'Every run streams its output live and is kept with its commit, trigger and duration.',
					},
					{
						title: 'Safe with untrusted input',
						text: 'Branch, commit and author from a webhook reach the steps only as environment variables, never pasted into a command.',
					},
					{
						title: 'After the deploy',
						text: 'Overrides are reapplied, the proxy is updated, and the containers Compose started are assigned to the pipeline’s site.',
					},
					{
						title: 'Clone a pipeline',
						text: 'The copy icon opens the editor filled in with an existing pipeline. Saving creates a new one with its own webhook secret, checked like any other.',
					},
					{
						title: 'Export and import',
						text: 'Move pipelines between servers as a JSON file, without IDs or secrets; the import matches repositories and sites for you.',
					},
					{
						title: 'One thing at a time',
						text: 'Runs are queued and executed one by one, and a deploy waits for a backup of the same site to finish, and the other way round.',
					},
				],
			},
			{
				id: 'backups',
				title: 'Backups',
				summary: 'Encrypted, scheduled restic backups of every site, and restores from the panel.',
				link: 'backups',
				more: 'Backups',
				shot: {
					name: 'backups',
					label: 'Backups',
					alt: 'The Shop nightly backup plan: every day at 03:00, its snapshots and the contents of the latest, split into database dumps and Docker volumes.',
					caption: 'A backup plan: snapshots to browse, download and restore.',
				},
				items: [
					{
						title: 'Destinations',
						text: 'A local folder, SFTP (with the host key pinned once you confirm it), Amazon S3 and S3-compatible storage, Backblaze B2 and Google Cloud Storage.',
					},
					{
						title: 'Plans per site',
						text: 'A schedule, how many recent, daily, weekly and monthly snapshots to keep, and which volumes and folders to leave out.',
					},
					{
						title: 'Consistent databases',
						text: 'MySQL, MariaDB, Percona and PostgreSQL are recognised by their image and dumped with their own tools while they run.',
					},
					{
						title: 'A choice per container',
						text: 'Dump it, stop it while copying, copy it while it runs, or leave it out.',
					},
					{
						title: 'Coverage at a glance',
						text: 'Which sites have no backup, and which ones failed or are overdue.',
					},
					{
						title: 'Browse and download',
						text: 'Look inside any snapshot and download a file, or a folder as a .zip.',
					},
					{
						title: 'Restore',
						text: 'A volume over the original or into a new one, a folder in place, or a database dump straight into its container.',
					},
					{
						title: 'Recovery kit',
						text: 'The repository password, kept behind your own, so the data can be restored with plain restic from any machine.',
					},
					{
						title: 'Part of the workflow',
						text: 'Run a backup as a pipeline step, or before an image update: if the backup fails, nothing is touched.',
					},
					{
						title: 'Nothing skipped',
						text: 'A run missed while the server was off starts at the next boot; wrong credentials fail fast with restic’s own error.',
					},
				],
			},
			{
				id: 'sftp',
				title: 'SFTP',
				summary: 'Give the people of a site access to its files with any SFTP client.',
				link: 'sftp',
				more: 'SFTP',
				shot: {
					name: 'sftp',
					label: 'SFTP',
					alt: 'The shop site’s SFTP server, running on port 2222 with its host key: the folders and volumes it can expose, a note that one of them lies inside a pipeline’s checkout, and three accounts with their logins and access, one disabled.',
					caption: 'A site’s SFTP server: what it can expose, and who sees what.',
				},
				items: [
					{
						title: 'One server per site',
						text: 'In its own confined container: read-only filesystem, minimal privileges, its own network, port and host key.',
					},
					{
						title: 'Accounts',
						text: 'The site’s users, not Sirio’s, with a password, SSH keys or both, each enabled or disabled on its own.',
					},
					{
						title: 'Granted folder by folder',
						text: 'Each account sees only the volumes and folders it’s given, read-write or read-only.',
					},
					{
						title: 'The right owner',
						text: 'Uploaded files take the owner of the folder they land in, or one you choose, so the application can still read them.',
					},
					{
						title: 'Folders of a deployed repository',
						text: 'A folder inside a pipeline’s checkout, like a Compose project’s ./uploads, can be shared too, read-only unless the site’s containers write to it, with a warning that deploys remove what .gitignore doesn’t list.',
					},
					{
						title: 'Nothing it shouldn’t',
						text: 'System paths, the Docker socket, Sirio’s data, home directories, database files and data shared with other sites are never exposed.',
					},
				],
			},
			{
				id: 'transfers',
				title: 'Transfers between panels',
				summary: 'Copy a site’s data onto a site of another Sirio panel, to move it to a new server or refresh a staging copy.',
				link: 'transfers',
				more: 'Transfers between panels',
				items: [
					{
						title: 'Linked sites',
						text: 'The receiving panel creates the link and hands out an invite. The sender pins its certificate, and every request between the two is signed.',
					},
					{
						title: 'Volumes, databases and folders',
						text: 'Each item is paired with its counterpart on the other side, and you see what it would copy before anything moves. Databases are dumped one by one, so the receiver keeps its own users.',
					},
					{
						title: 'The receiver decides',
						text: 'Its protected files, the files a repository tracks, device files and links leading outside an item are never written.',
					},
					{
						title: 'All or nothing',
						text: 'Nothing is applied until every file and dump has arrived intact. The containers using a target stop while it’s written and start again afterwards.',
					},
					{
						title: 'Off until you want it',
						text: 'An administrator turns transfers on in Settings, and permissions decide who links sites and who sends.',
					},
				],
			},
			{
				id: 'host',
				title: 'The host',
				summary: 'Packages, ports and power for the machine under the containers.',
				link: 'packages',
				more: 'System packages',
				shot: {
					name: 'ports',
					label: 'Host',
					alt: 'The Ports page: a warning about SSH on the default port, a note that fail2ban isn’t installed, and the listening ports with their exposure and owner.',
					caption: 'Listening ports, with the warnings that matter.',
				},
				items: [
					{
						title: 'System packages',
						text: 'Pending updates from apt, dnf, yum or apk, security fixes highlighted. Upgrade everything or a few packages, remove unused ones and clear the cache, following the output live.',
					},
					{
						title: 'Restart required',
						text: 'A notice when an update or a newer kernel is waiting for the server to restart, on every distribution.',
					},
					{
						title: 'Listening ports',
						text: 'Every port listening on the host and every port Docker publishes, with its owner and whether it’s reachable from outside.',
						link: 'security',
						anchor: 'listening-ports',
						more: 'Listening ports',
					},
					{
						title: 'Security findings',
						text: 'Warnings on SSH accepting root or passwords, read from sshd itself, or holding a configuration sshd won’t start with; databases and the Docker API on public addresses, unencrypted protocols, exposed file sharing, remote desktops and admin panels, and Docker ports that skip the firewall.',
					},
					{
						title: 'Restart and shut down',
						text: 'Reboot or power off the server from the panel. Sirio warns about deploys and backups in progress and about containers Docker won’t start again, and waits for the machine to come back.',
					},
				],
			},
			{
				id: 'fail2ban',
				title: 'fail2ban',
				summary: 'Brute-force protection for SSH, set up and run from the panel.',
				link: 'security',
				anchor: 'fail2ban',
				more: 'fail2ban',
				items: [
					{
						title: 'One-click setup',
						text: 'Sirio installs fail2ban, reads the ports SSH really listens on and turns the sshd jail on.',
					},
					{
						title: 'Jails and bans',
						text: 'Every jail with its failures and bans, each banned address with its expiry, and the address you’re connected from.',
					},
					{
						title: 'Ban and unban',
						text: 'By hand, on any jail. Sirio refuses to ban you, local addresses and the ones on the whitelist.',
					},
					{
						title: 'Limits and whitelist',
						text: 'Ban time, find time and retries, plus addresses never to ban, with one click to add your own. When jail.local overrides a value, the panel says so.',
					},
					{
						title: 'Repeat offenders',
						text: 'Turn on recidive to ban for longer whoever keeps getting banned.',
					},
					{
						title: 'History',
						text: 'Every past ban, read from fail2ban’s own database.',
					},
				],
			},
			{
				id: 'notifications',
				title: 'Notifications',
				summary: 'Hear about what needs attention, once, from whichever channel you read.',
				link: 'notifications',
				more: 'Notifications',
				shot: {
					name: 'notifications',
					label: 'Notifications',
					alt: 'The notification settings, with email sent through an SMTP relay, and the bell open on the latest notifications: a container down and running again, a disk filling up, a pipeline failed and working again, the updates summary.',
					caption: 'Email through your relay, and the latest notifications under the bell.',
				},
				items: [
					{
						title: 'What it reports',
						text: 'Failed backups and backups that stop running, failed deploys, containers that crash, run out of memory or turn unhealthy, disks filling up, and Sirio updates. Each one again when it recovers.',
						link: 'notifications',
						anchor: 'events',
						more: 'Events',
					},
					{
						title: 'Once per change',
						text: 'One notification when something breaks and one when it works again, not one per check. A restart repeats nothing, and stops someone asked for or one-off containers don’t count.',
					},
					{
						title: 'Daily summary',
						text: 'Package updates with the security ones first, containers with a newer image and a new Sirio release, at the hour you choose. Sent only when something in it is new.',
					},
					{
						title: 'Email, your way',
						text: 'Through an SMTP relay (Gmail, Brevo and SMTP2GO filled in with one click), or delivered directly by Sirio and signed with a DKIM key it creates for you.',
						link: 'notifications',
						anchor: 'choosing-how-email-is-sent',
						more: 'Choosing how email is sent',
					},
					{
						title: 'Delivery diagnosis',
						text: 'For direct delivery, a check of port 25, reverse DNS, SPF, DKIM and DMARC that sends nothing, and says what to fix.',
					},
					{
						title: 'Slack, Discord and your phone',
						text: 'A webhook that works as it is with Slack, Discord, Mattermost and Google Chat, or with a receiver of your own, and push notifications through ntfy.',
					},
					{
						title: 'Follows the permissions',
						text: 'Nobody hears about what the panel wouldn’t show them. Each user picks which categories reach them by email.',
					},
					{
						title: 'The bell',
						text: 'The latest notifications in the panel’s top bar, with the unread ones counted.',
					},
					{
						title: 'Tests and deliveries',
						text: 'Send a test to any mailbox and to each channel, see the latest deliveries with their errors. Failed sends are retried for up to a day.',
					},
				],
			},
			{
				id: 'people',
				title: 'Users and permissions',
				summary: 'Several people on one panel, each with exactly the access they need.',
				link: 'security',
				anchor: 'authorization',
				more: 'Authorization',
				items: [
					{
						title: 'Accounts',
						text: 'Administrators and users, signing in by email. Administrators add, edit and remove accounts and reset their passwords.',
					},
					{
						title: 'Permissions per section',
						text: 'Grant Sites, Proxy, Packages, Docker, Backups or Settings: one section of the panel each.',
					},
					{
						title: 'Per site, per action',
						text: 'Give access to single sites, then take away individual actions: run a pipeline but not edit it, restore a backup, never open a terminal in a container.',
					},
					{
						title: 'A site isn’t the server',
						text: 'Site users can’t run shell steps, mount host folders or reach other sites’ volumes, networks and containers. Compose files of pipelines without host access are checked before they run; an administrator can grant it per pipeline.',
						link: 'security',
						anchor: 'what-a-site-permission-cant-do',
						more: 'What a site permission can’t do',
					},
					{
						title: 'Activity log',
						text: 'Who did what, when, on which resource and from where, on its own page. Filter by user, action, text and dates, and keep scrolling back.',
					},
					{
						title: 'Sessions',
						text: 'httpOnly session cookies, CSRF protection and a limit on login attempts.',
					},
					{
						title: 'Locked out',
						text: 'Reset any password, or start over with a new administrator, from the command line on the server.',
						link: 'installation',
						anchor: 'i-lost-the-password',
						more: 'I lost the password',
					},
					{
						title: 'Your language, your theme',
						text: 'English or Italian for each user, light or dark.',
					},
				],
			},
			{
				id: 'sirio',
				title: 'Install and updates',
				summary: 'One binary, no agent, and it keeps itself up to date.',
				link: 'installation',
				more: 'Installation',
				items: [
					{
						title: 'One binary',
						text: 'Panel, API and SQLite database in a single Go binary running as a systemd service. Nothing to deploy alongside, no external database.',
					},
					{
						title: 'Installer and wizard',
						text: 'One script installs the service; a wizard, unlocked by a single-use setup code the installer prints, creates the first administrator and installs Docker if needed.',
					},
					{
						title: 'HTTPS for the panel',
						text: 'Encrypted from the first start, with a self-signed certificate whose fingerprint the installer prints. Then behind your own Caddy or nginx, behind Sirio’s managed proxy, or with direct TLS.',
						link: 'installation',
						anchor: '3-a-real-certificate',
						more: 'A real certificate',
					},
					{
						title: 'Self-update',
						text: 'A check every six hours; install by hand, or automatically up to patch, minor or major releases.',
						link: 'updates',
						more: 'Updates',
					},
					{
						title: 'Signed releases',
						text: 'Every release is signed, verified before it’s installed and again by the running version, and rolled back on its own if the new version doesn’t stay up.',
					},
					{
						title: 'Unprivileged by design',
						text: 'Sirio runs without root on a system it can’t write to; every privileged action is a request that a root helper checks against its own closed list.',
						link: 'security',
						more: 'The security model',
					},
					{
						title: 'Encrypted secrets',
						text: 'Git tokens, deploy keys, webhook secrets and backup credentials are encrypted with AES-256-GCM and never sent back to the browser.',
					},
					{
						title: 'amd64 and arm64',
						text: 'Any Linux with systemd, on either architecture.',
					},
				],
			},
		],
		compare: {
			id: 'compare',
			title: 'Sirio and other panels',
			summary:
				'Plesk, cPanel and Webmin are excellent at their own job: hosting classic PHP sites, with email and client accounts. Sirio does a different one: running the containers on a server.',
			columns: ['Sirio', 'Plesk', 'cPanel', 'Webmin'],
			rows: [
				{
					label: 'Built for',
					cells: [
						['', 'People running containers on their own server'],
						['', 'Web hosting and agencies'],
						['', 'Shared hosting and resellers'],
						['', 'General system administration'],
					],
				},
				{
					label: 'Docker and Compose',
					cells: [
						['full', 'Containers, images, volumes, networks, logs and a terminal'],
						['part', 'Docker extension, with Compose stacks (no Dockerfiles)'],
						['none', 'No container management'],
						['part', 'Third-party modules only'],
					],
				},
				{
					label: 'Deploy from git',
					cells: [
						['full', 'Step-based pipelines, webhooks, rollbacks and logs'],
						['part', 'Git extension with webhooks and post-deploy commands'],
						['part', 'A .cpanel.yml file; automatic on push only for repositories created in the panel; no webhooks or rollbacks'],
						['none', 'Not built in'],
					],
				},
				{
					label: 'HTTPS and proxy',
					cells: [
						['full', 'Managed Caddy, automatic HTTPS, routes checked before they go live'],
						['part', 'Built-in Let’s Encrypt'],
						['part', 'AutoSSL'],
						['part', 'Built-in Let’s Encrypt, proxy set up by hand'],
					],
				},
				{
					label: 'Backups',
					cells: [
						['full', 'Encrypted restic, per site, with restore from the panel'],
						['part', 'Built-in backups; scheduled backups to remote storage are a premium feature'],
						['part', 'Built-in WHM backups'],
						['part', 'Module for configuration files and the filesystem'],
					],
				},
				{
					label: 'Backup destinations',
					cells: [
						['', 'Local folder, SFTP (with the host key pinned), Amazon S3 and S3-compatible, Backblaze B2, Google Cloud Storage'],
						['', 'FTP(S); S3 and SFTP through extensions'],
						['', 'Amazon S3 and S3-compatible, Backblaze B2, Google Drive, SFTP, FTP, Rsync, WebDAV, a local directory'],
						['', 'Local folder, FTP, SSH'],
					],
				},
				{
					label: 'Image updates',
					cells: [
						['full', 'Checked every six hours, updated on request'],
						['none', 'No check: you recreate the container by hand'],
						['none', 'No container management'],
						['none', 'Not built in'],
					],
				},
				{
					label: 'Email, DNS, multi-client hosting',
					cells: [
						['none', 'Not its purpose'],
						['full', 'Native'],
						['full', 'Native'],
						['part', 'Through modules'],
					],
				},
				{
					label: 'PHP and WordPress sites',
					cells: [
						['none', 'If you have them, they run in a container'],
						['full', 'Native'],
						['full', 'Native'],
						['part', 'Through modules'],
					],
				},
				{
					label: 'Installation',
					cells: [
						['', 'One binary, no agent, amd64 and arm64'],
						['', 'Full suite'],
						['', 'Full suite, on a freshly installed AlmaLinux, CloudLinux or Ubuntu 24.04; no ARM'],
						['', 'Package with modules'],
					],
				},
			],
			legend: { full: 'Native, central to the product', part: 'Partial: an extension, a module or by hand', none: 'Not what it is for' },
			how: 'If you host PHP sites for clients, with mailboxes and DNS, pick Plesk or cPanel. If you administer a server in general, Webmin is a good starting point. If your server runs containers and you want deploys, HTTPS and backups in one place, pick Sirio.',
			verified: 'Checked in November 2026 against the documentation of each panel. They release often: if something here is out of date, tell us.',
		},
	},
	it: {
		lead: 'Tutto quello che fa Sirio, in un solo posto. Ogni sezione rimanda alla documentazione che la spiega a fondo.',
		index: 'Sezioni',
		count: 'funzionalità',
		categories: [
			{
				id: 'docker',
				title: 'Docker',
				summary: 'I container dell’host e tutto quello che gli sta intorno, senza aprire un terminale.',
				link: 'image-updates',
				more: 'Aggiornamento delle immagini',
				shot: {
					name: 'container',
					label: 'Docker',
					alt: 'Il container blog-web: processore, memoria, rete e disco, con il log degli accessi in diretta e le schede per terminale, configurazione e ambiente.',
					caption: 'La pagina di un container: statistiche e log in diretta, un terminale, la sua configurazione.',
				},
				items: [
					{
						title: 'L’host a colpo d’occhio',
						text: 'CPU, memoria, disco e uptime della macchina, ogni container disegnato come una stella e collegato agli altri del suo progetto Compose, e gli ultimi deploy.',
					},
					{
						title: 'Container',
						text: 'Raggruppati per sito, con quelli condivisi a parte. Avvia, ferma, riavvia, metti in pausa, riprendi ed elimina. Per ognuno immagine, stato, salute, indirizzi e porte pubblicate.',
					},
					{
						title: 'Crea un container',
						text: 'Da qualunque immagine, con porte, variabili d’ambiente, volumi e quanto Docker aspetta che si fermi. Le porte restano su localhost se non chiedi altro, con un avviso quando una diventa pubblica.',
					},
					{
						title: 'Log e statistiche dal vivo',
						text: 'I log arrivano mentre vengono scritti, CPU, memoria, rete e disco si aggiornano dal vivo, e la configurazione completa con i mount è a una scheda di distanza.',
					},
					{
						title: 'Un terminale nel browser',
						text: 'Una shell dentro qualunque container in esecuzione, direttamente dal pannello.',
					},
					{
						title: 'Variabili e porte sovrascritte',
						text: 'Aggiungi o cambia variabili d’ambiente e porte dell’host di un container. Vengono riapplicate dopo ogni deploy, e su un servizio Compose toglierne una riporta il valore del compose.',
					},
					{
						title: 'Svuota i log',
						text: 'Svuota i file di log di un container: Sirio lo ferma, li cancella e lo riavvia.',
					},
					{
						title: 'Niente perdite silenziose',
						text: 'Prima di ricreare un container, Sirio cerca i file modificati al suo interno e te li elenca, perché ricrearlo li butterebbe via.',
					},
					{
						title: 'Immagini, volumi e reti',
						text: 'Scarica immagini seguendo l’avanzamento, eliminale e fai pulizia vedendo lo spazio che occupano; crea ed elimina volumi e reti, con quelli in uso segnalati.',
					},
					{
						title: 'Aggiornamento delle immagini',
						text: 'Ogni sei ore Sirio chiede al registry se il tag di un container punta a un’immagine più recente, e lo aggiorna quando vuoi, se credi dopo un backup del suo sito. I container che pubblica una pipeline restano a quella pipeline.',
					},
					{
						title: 'Docker te lo installa lui',
						text: 'Se Docker manca, il wizard del primo avvio lo installa dal repository ufficiale di Docker, o dal pacchetto della distribuzione.',
					},
				],
			},
			{
				id: 'sites',
				title: 'Siti, domini e HTTPS',
				summary: 'Un sito raggruppa domini, container, pipeline, backup e SFTP. Un proxy Caddy gestito lo mette online.',
				link: 'domains',
				more: 'Domini e siti',
				shot: {
					name: 'site',
					label: 'Siti',
					alt: 'Il sito shop: due domini in HTTPS, una rotta pubblica e una rotta /admin protetta dalla lista d’accesso Staff, con i due utenti della lista.',
					caption: 'Un sito: i suoi domini, le sue rotte e le liste d’accesso che le proteggono.',
				},
				items: [
					{
						title: 'Siti',
						text: 'Un posto per ogni progetto: i suoi domini e le sue route, i suoi container, le pipeline che lo pubblicano, i piani di backup e il server SFTP.',
					},
					{
						title: 'HTTPS automatico',
						text: 'I certificati vengono ottenuti e rinnovati da soli. Un dominio può anche usare un certificato interno, o HTTP semplice.',
					},
					{
						title: 'Route',
						text: 'Manda un dominio, o un suo percorso, a un container o a qualunque host e porta. Un dominio può avere molte route, un container molti domini.',
					},
					{
						title: 'Controllato prima di andare online',
						text: 'Caddy convalida ogni modifica prima che venga applicata, e una rifiutata viene annullata, così un dominio sbagliato non butta giù gli altri siti. Il proxy viene riallineato dopo ogni deploy e ogni minuto.',
					},
					{
						title: 'Controllo DNS',
						text: 'Verifica se un dominio punta già al server prima di aspettarne il certificato.',
					},
					{
						title: 'Il pannello su un suo dominio',
						text: 'Servi Sirio stesso attraverso il proxy, in HTTPS su un suo dominio, sulla 443 o su un’altra porta.',
						link: 'domains',
						anchor: 'esporre-il-pannello-stesso',
						more: 'Esporre il pannello',
					},
					{
						title: 'La configurazione generata, in vista',
						text: 'Il Caddyfile scritto da Sirio è mostrato così com’è, insieme all’ultimo errore quando una modifica è stata rifiutata.',
					},
					{
						title: 'Proprietà dei container',
						text: 'Un container appartiene a un sito o è condiviso tra più siti, e questo decide chi può gestirlo e cosa salva il backup di ogni sito.',
					},
				],
			},
			{
				id: 'access',
				title: 'Route protette da password',
				summary: 'Autenticazione HTTP davanti a qualunque route, senza toccare l’applicazione che c’è dietro.',
				link: 'domains',
				anchor: 'rotte-protette-da-password',
				more: 'Rotte protette da password',
				items: [
					{
						title: 'Liste di accesso',
						text: 'Elenchi di visitatori per sito, ognuno con la sua password, salvata solo come hash bcrypt. Una lista può proteggere quante route vuoi.',
					},
					{
						title: 'Basic auth sul proxy',
						text: 'Il browser chiede le credenziali prima che la richiesta arrivi al container, e le credenziali vengono tolte prima che ci arrivi.',
					},
					{
						title: 'Nel dubbio, chiuso',
						text: 'Una lista rimasta vuota o sparita risponde 403: una route protetta non diventa mai pubblica per sbaglio. Una lista in uso non si può eliminare.',
					},
					{
						title: 'Importa da .htpasswd',
						text: 'Incolla o scegli un file .htpasswd di Apache per portare gli utenti che hai già, o fatti generare da Sirio una password robusta.',
					},
				],
			},
			{
				id: 'pipelines',
				title: 'Repository e pipeline',
				summary: 'Dal git push ai container in esecuzione, con ogni passo registrato.',
				link: 'pipeline',
				more: 'Pipeline',
				shot: {
					name: 'run',
					label: 'Pipeline',
					alt: 'Un’esecuzione riuscita della pipeline Deploy API: commit, durata e avvio, e la fine del log, dalla build Docker alla sostituzione del container.',
					caption: 'Un’esecuzione di una pipeline, con il log completo.',
				},
				items: [
					{
						title: 'Repository',
						text: 'Pubblici, con un token HTTPS o con una deploy key SSH. Token e chiavi vengono cifrati e non vengono più mostrati.',
					},
					{
						title: 'Passi di build e deploy',
						text: 'Una fase di build e una di deploy fatte di comandi shell, build Docker, comandi Compose, riavvii di container e backup.',
					},
					{
						title: 'Rilevati dal Compose',
						text: 'Sirio trova il file compose nel repository e ti propone il passo di deploy, da rivedere prima di salvare.',
					},
					{
						title: 'Webhook',
						text: 'Pubblica a ogni push su un branch o a ogni nuovo tag, da GitHub, GitLab o Gitea. Ogni richiesta è verificata dalla sua firma HMAC; il segreto si vede una volta sola e si può rigenerare.',
					},
					{
						title: 'Avvii a mano e rollback',
						text: 'Lancia una pipeline a mano su qualunque branch, scelto dall’elenco del repository, o su un tag o un commit; interrompi un’esecuzione, e rilanciane una vecchia per tornare indietro.',
					},
					{
						title: 'Log dal vivo e storico',
						text: 'Ogni esecuzione mostra il suo output dal vivo e resta salvata con commit, origine e durata.',
					},
					{
						title: 'Al sicuro dall’input non fidato',
						text: 'Branch, commit e autore che arrivano da un webhook raggiungono i passi solo come variabili d’ambiente, mai incollati in un comando.',
					},
					{
						title: 'Dopo il deploy',
						text: 'Le sovrascritture vengono riapplicate, il proxy aggiornato, e i container avviati da Compose assegnati al sito della pipeline.',
					},
					{
						title: 'Clona una pipeline',
						text: 'L’icona di copia apre l’editor già compilato con una pipeline esistente. Salvando se ne crea una nuova, con il suo segreto del webhook, controllata come ogni altra.',
					},
					{
						title: 'Esporta e importa',
						text: 'Sposta le pipeline tra server come file JSON, senza ID né segreti; l’import abbina da solo repository e siti.',
					},
					{
						title: 'Una cosa alla volta',
						text: 'Le esecuzioni vanno in coda e partono una dopo l’altra, e un deploy aspetta che finisca il backup dello stesso sito, e viceversa.',
					},
				],
			},
			{
				id: 'backups',
				title: 'Backup',
				summary: 'Backup restic cifrati e pianificati di ogni sito, e ripristini dal pannello.',
				link: 'backups',
				more: 'Backup',
				shot: {
					name: 'backups',
					label: 'Backup',
					alt: 'Il piano di backup Shop nightly: ogni giorno alle 03:00, i suoi snapshot e il contenuto dell’ultimo, diviso in dump dei database e volumi Docker.',
					caption: 'Un piano di backup: snapshot da sfogliare, scaricare e ripristinare.',
				},
				items: [
					{
						title: 'Destinazioni',
						text: 'Una cartella locale, SFTP (con la chiave dell’host fissata dopo che l’hai confermata), Amazon S3 e storage compatibili S3, Backblaze B2 e Google Cloud Storage.',
					},
					{
						title: 'Piani per sito',
						text: 'Una pianificazione, quanti snapshot recenti, giornalieri, settimanali e mensili tenere, e quali volumi e cartelle lasciare fuori.',
					},
					{
						title: 'Database coerenti',
						text: 'MySQL, MariaDB, Percona e PostgreSQL vengono riconosciuti dall’immagine ed esportati con i loro strumenti mentre girano.',
					},
					{
						title: 'Una scelta per container',
						text: 'Esportalo con un dump, fermalo durante la copia, copialo mentre gira, o lascialo fuori.',
					},
					{
						title: 'Copertura a colpo d’occhio',
						text: 'Quali siti non hanno un backup, e quali sono falliti o in ritardo.',
					},
					{
						title: 'Sfoglia e scarica',
						text: 'Guarda dentro qualunque snapshot e scarica un file, o una cartella come .zip.',
					},
					{
						title: 'Ripristino',
						text: 'Un volume sopra l’originale o in uno nuovo, una cartella al suo posto, o un dump di database direttamente nel suo container.',
					},
					{
						title: 'Kit di recupero',
						text: 'La password del repository, protetta dalla tua, così i dati si possono ripristinare con restic da qualunque macchina.',
					},
					{
						title: 'Parte del flusso di lavoro',
						text: 'Lancia un backup come passo di una pipeline, o prima di aggiornare un’immagine: se il backup fallisce, non si tocca niente.',
					},
					{
						title: 'Niente salti',
						text: 'Un backup saltato mentre il server era spento parte all’avvio successivo; credenziali sbagliate falliscono subito con l’errore di restic.',
					},
				],
			},
			{
				id: 'sftp',
				title: 'SFTP',
				summary: 'Dai alle persone di un sito accesso ai suoi file con qualunque client SFTP.',
				link: 'sftp',
				more: 'SFTP',
				shot: {
					name: 'sftp',
					label: 'SFTP',
					alt: 'Il server SFTP del sito shop, attivo sulla porta 2222 con la sua chiave host: le cartelle e i volumi che può esporre, una nota che una di loro sta dentro il checkout di una pipeline, e tre account con il loro accesso, uno disattivato.',
					caption: 'Il server SFTP di un sito: cosa può esporre, e chi vede cosa.',
				},
				items: [
					{
						title: 'Un server per sito',
						text: 'In un suo container confinato: filesystem in sola lettura, privilegi minimi, una sua rete, una sua porta e una sua chiave host.',
					},
					{
						title: 'Account',
						text: 'Gli utenti del sito, non quelli di Sirio, con una password, chiavi SSH o entrambe, ognuno attivabile e disattivabile da solo.',
					},
					{
						title: 'Cartella per cartella',
						text: 'Ogni account vede solo i volumi e le cartelle che gli assegni, in lettura e scrittura o in sola lettura.',
					},
					{
						title: 'Il proprietario giusto',
						text: 'I file caricati prendono il proprietario della cartella in cui finiscono, o quello che scegli tu, così l’applicazione riesce ancora a leggerli.',
					},
					{
						title: 'Le cartelle di un repository pubblicato',
						text: 'Si può condividere anche una cartella dentro il checkout di una pipeline, come la ./uploads di un progetto Compose, in sola lettura se i container del sito non ci scrivono, con l’avviso che ogni deploy toglie ciò che il .gitignore non elenca.',
					},
					{
						title: 'Niente di quello che non deve',
						text: 'Percorsi di sistema, il socket di Docker, i dati di Sirio, le home, i file dei database e i dati condivisi con altri siti non vengono mai esposti.',
					},
				],
			},
			{
				id: 'transfers',
				title: 'Trasferimenti tra pannelli',
				summary: 'Copia i dati di un sito su un sito di un altro pannello Sirio, per spostarlo su un nuovo server o aggiornare una copia di staging.',
				link: 'transfers',
				more: 'Trasferimenti tra pannelli',
				items: [
					{
						title: 'Siti collegati',
						text: 'Il pannello che riceve crea il collegamento e consegna un invito. Chi invia fissa il suo certificato, e ogni richiesta tra i due è firmata.',
					},
					{
						title: 'Volumi, database e cartelle',
						text: 'Ogni elemento viene abbinato al suo corrispondente dall’altra parte, e vedi cosa copierebbe prima che si muova qualcosa. I database vengono esportati uno alla volta, così chi riceve conserva i propri utenti.',
					},
					{
						title: 'Decide chi riceve',
						text: 'I suoi file protetti, i file tracciati da un repository, i file di dispositivo e i link che portano fuori da un elemento non vengono mai scritti.',
					},
					{
						title: 'Tutto o niente',
						text: 'Non si applica nulla finché ogni file e ogni dump non è arrivato integro. I container che usano una destinazione si fermano mentre viene scritta e ripartono dopo.',
					},
					{
						title: 'Spenti finché non servono',
						text: 'Un amministratore attiva i trasferimenti nelle Impostazioni, e i permessi decidono chi collega i siti e chi invia.',
					},
				],
			},
			{
				id: 'host',
				title: 'L’host',
				summary: 'Pacchetti, porte e alimentazione della macchina sotto i container.',
				link: 'packages',
				more: 'Pacchetti di sistema',
				shot: {
					name: 'ports',
					label: 'Host',
					alt: 'La pagina Porte: un avviso su SSH sulla porta predefinita, una nota su fail2ban non installato, e le porte in ascolto con esposizione e proprietario.',
					caption: 'Le porte in ascolto, con gli avvisi che contano.',
				},
				items: [
					{
						title: 'Pacchetti di sistema',
						text: 'Aggiornamenti disponibili da apt, dnf, yum o apk, con quelli di sicurezza in evidenza. Aggiorna tutto o solo alcuni pacchetti, rimuovi quelli inutilizzati e svuota la cache, seguendo l’output dal vivo.',
					},
					{
						title: 'Riavvio richiesto',
						text: 'Un avviso quando un aggiornamento o un kernel più recente aspetta che il server venga riavviato, su ogni distribuzione.',
					},
					{
						title: 'Porte in ascolto',
						text: 'Ogni porta in ascolto sull’host e ogni porta pubblicata da Docker, con chi la usa e se è raggiungibile dall’esterno.',
						link: 'security',
						anchor: 'porte-in-ascolto',
						more: 'Porte in ascolto',
					},
					{
						title: 'Avvisi di sicurezza',
						text: 'SSH che accetta root o password, letto da sshd stesso, o con una configurazione con cui sshd non ripartirebbe; database e API di Docker su indirizzi pubblici, protocolli non cifrati, condivisione file, desktop remoti e pannelli di amministrazione esposti, e porte di Docker che scavalcano il firewall.',
					},
					{
						title: 'Riavvia e spegni',
						text: 'Riavvia o spegni il server dal pannello. Sirio avvisa se ci sono deploy o backup in corso e container che Docker non farà ripartire, e aspetta che la macchina torni su.',
					},
				],
			},
			{
				id: 'fail2ban',
				title: 'fail2ban',
				summary: 'Protezione dai tentativi di accesso a forza bruta su SSH, configurata e gestita dal pannello.',
				link: 'security',
				anchor: 'fail2ban',
				more: 'fail2ban',
				items: [
					{
						title: 'Installazione con un clic',
						text: 'Sirio installa fail2ban, legge le porte su cui SSH ascolta davvero e attiva la jail sshd.',
					},
					{
						title: 'Jail e ban',
						text: 'Ogni jail con i suoi tentativi falliti e i suoi ban, ogni indirizzo bannato con la sua scadenza, e l’indirizzo da cui sei collegato.',
					},
					{
						title: 'Banna e sbanna',
						text: 'A mano, su qualunque jail. Sirio si rifiuta di bannare te, gli indirizzi locali e quelli in whitelist.',
					},
					{
						title: 'Limiti e whitelist',
						text: 'Durata del ban, finestra di osservazione e tentativi, più gli indirizzi da non bannare mai, con un clic per aggiungere il tuo. Se jail.local sovrascrive un valore, il pannello te lo dice.',
					},
					{
						title: 'Recidivi',
						text: 'Attiva recidive per bannare più a lungo chi continua a farsi bannare.',
					},
					{
						title: 'Storico',
						text: 'Tutti i ban passati, letti dal database di fail2ban.',
					},
				],
			},
			{
				id: 'notifications',
				title: 'Notifiche',
				summary: 'Sapere cosa richiede attenzione, una volta sola, dal canale che leggi.',
				link: 'notifications',
				more: 'Notifiche',
				shot: {
					name: 'notifications',
					label: 'Notifiche',
					alt: 'Le impostazioni delle notifiche, con le email inviate tramite un relay SMTP, e la campanella aperta sulle ultime notifiche: un container giù e di nuovo in esecuzione, un disco quasi pieno, una pipeline fallita e di nuovo funzionante, il riepilogo degli aggiornamenti.',
					caption: 'Le email tramite il tuo relay, e le ultime notifiche sotto la campanella.',
				},
				items: [
					{
						title: 'Cosa segnala',
						text: 'Backup falliti e backup che smettono di partire, deploy falliti, container che vanno in crash, finiscono la memoria o risultano unhealthy, dischi che si riempiono e aggiornamenti di Sirio. E di nuovo quando tornano a posto.',
						link: 'notifications',
						anchor: 'eventi',
						more: 'Eventi',
					},
					{
						title: 'Una volta per cambiamento',
						text: 'Una notifica quando qualcosa si rompe e una quando torna a funzionare, non una per controllo. Un riavvio non ripete nulla, e gli arresti richiesti o i container usa e getta non contano.',
					},
					{
						title: 'Riepilogo giornaliero',
						text: 'Aggiornamenti dei pacchetti con quelli di sicurezza in testa, container con un’immagine più recente e una nuova release di Sirio, all’ora che scegli. Inviato solo quando contiene qualcosa di nuovo.',
					},
					{
						title: 'Email, come preferisci',
						text: 'Tramite un relay SMTP (Gmail, Brevo e SMTP2GO compilati con un clic), o consegnate direttamente da Sirio e firmate con una chiave DKIM che crea per te.',
						link: 'notifications',
						anchor: 'scegliere-come-inviare-le-email',
						more: 'Scegliere come inviare le email',
					},
					{
						title: 'Diagnosi della consegna',
						text: 'Per la consegna diretta, un controllo di porta 25, DNS inverso, SPF, DKIM e DMARC che non invia nulla, e dice cosa sistemare.',
					},
					{
						title: 'Slack, Discord e il telefono',
						text: 'Un webhook che funziona così com’è con Slack, Discord, Mattermost e Google Chat, o con un ricevitore tuo, e notifiche push tramite ntfy.',
					},
					{
						title: 'Segue i permessi',
						text: 'Nessuno viene avvisato di quello che il pannello non gli mostrerebbe. Ogni utente sceglie quali categorie ricevere via email.',
					},
					{
						title: 'La campanella',
						text: 'Le ultime notifiche nella barra in alto del pannello, con il conto di quelle non lette.',
					},
					{
						title: 'Prove e consegne',
						text: 'Invia una prova a qualunque casella e su ogni canale, guarda le ultime consegne con i loro errori. Gli invii falliti vengono ritentati per un giorno.',
					},
				],
			},
			{
				id: 'people',
				title: 'Utenti e permessi',
				summary: 'Più persone sullo stesso pannello, ognuna con l’accesso che le serve, né più né meno.',
				link: 'security',
				anchor: 'autorizzazione',
				more: 'Autorizzazione',
				items: [
					{
						title: 'Account',
						text: 'Amministratori e utenti, che accedono con l’email. Gli amministratori aggiungono, modificano ed eliminano account e ne reimpostano la password.',
					},
					{
						title: 'Permessi per sezione',
						text: 'Concedi Siti, Proxy, Pacchetti, Docker, Backup o Impostazioni: ognuno una sezione del pannello.',
					},
					{
						title: 'Per sito, per azione',
						text: 'Dai accesso a singoli siti, poi togli le singole azioni: lanciare una pipeline ma non modificarla, ripristinare un backup, non aprire mai un terminale in un container.',
					},
					{
						title: 'Un sito non è il server',
						text: 'Gli utenti di un sito non possono eseguire step shell, montare cartelle dell’host né toccare volumi, reti e container di altri siti. I file Compose delle pipeline senza accesso all’host vengono controllati prima di partire; un amministratore può concederlo pipeline per pipeline.',
						link: 'security',
						anchor: 'cosa-un-permesso-su-un-sito-non-consente',
						more: 'Cosa non può fare il permesso su un sito',
					},
					{
						title: 'Registro delle attività',
						text: 'Chi ha fatto cosa, quando, su quale risorsa e da dove, in una pagina tutta sua. Filtra per utente, azione, testo e date, e risali quanto vuoi.',
					},
					{
						title: 'Sessioni',
						text: 'Cookie di sessione httpOnly, protezione CSRF e un limite ai tentativi di accesso.',
					},
					{
						title: 'Rimasto fuori',
						text: 'Reimposta qualunque password, o riparti con un nuovo amministratore, dalla riga di comando sul server.',
						link: 'installation',
						anchor: 'ho-perso-la-password',
						more: 'Ho perso la password',
					},
					{
						title: 'La tua lingua, il tuo tema',
						text: 'Italiano o inglese per ogni utente, chiaro o scuro.',
					},
				],
			},
			{
				id: 'sirio',
				title: 'Installazione e aggiornamenti',
				summary: 'Un solo binario, nessun agente, e si tiene aggiornato da solo.',
				link: 'installation',
				more: 'Installazione',
				items: [
					{
						title: 'Un solo binario',
						text: 'Pannello, API e database SQLite in un singolo binario Go che gira come servizio systemd. Niente da installare accanto, nessun database esterno.',
					},
					{
						title: 'Installer e wizard',
						text: 'Uno script installa il servizio; un wizard, sbloccato da un codice di setup monouso che l’installer stampa, crea il primo amministratore e, se serve, installa Docker.',
					},
					{
						title: 'HTTPS per il pannello',
						text: 'Cifrato fin dal primo avvio, con un certificato autofirmato di cui l’installer stampa l’impronta. Poi dietro il tuo Caddy o nginx, dietro il proxy gestito da Sirio, o con TLS diretto.',
						link: 'installation',
						anchor: '3-un-certificato-vero',
						more: 'Un certificato vero',
					},
					{
						title: 'Si aggiorna da solo',
						text: 'Un controllo ogni sei ore; installa a mano, o in automatico fino a release patch, minor o major.',
						link: 'updates',
						more: 'Aggiornamenti',
					},
					{
						title: 'Release firmate',
						text: 'Ogni release è firmata, verificata prima dell’installazione e di nuovo dalla versione in esecuzione, e ripristinata da sola se la nuova versione non resta su.',
					},
					{
						title: 'Senza privilegi per scelta',
						text: 'Sirio gira senza root su un sistema in cui non può scrivere; ogni azione privilegiata è una richiesta che un helper root ricontrolla contro il proprio elenco chiuso.',
						link: 'security',
						more: 'Il modello di sicurezza',
					},
					{
						title: 'Segreti cifrati',
						text: 'Token Git, deploy key, segreti dei webhook e credenziali dei backup sono cifrati con AES-256-GCM e non tornano mai al browser.',
					},
					{
						title: 'amd64 e arm64',
						text: 'Qualunque Linux con systemd, su entrambe le architetture.',
					},
				],
			},
		],
		compare: {
			id: 'compare',
			title: 'Sirio e gli altri pannelli',
			summary:
				'Plesk, cPanel e Webmin sono ottimi nel loro mestiere: l’hosting di siti PHP, con email e account per i clienti. Sirio fa un altro mestiere: gestire i container di un server.',
			columns: ['Sirio', 'Plesk', 'cPanel', 'Webmin'],
			rows: [
				{
					label: 'Pensato per',
					cells: [
						['', 'Chi gestisce container su un proprio server'],
						['', 'Hosting di siti e agenzie'],
						['', 'Hosting condiviso e rivendita'],
						['', 'Amministrazione generale del sistema'],
					],
				},
				{
					label: 'Docker e Compose',
					cells: [
						['full', 'Containers, immagini, volumi, reti, log e terminale'],
						['part', 'Estensione Docker, con stack Compose (senza Dockerfile)'],
						['none', 'Nessuna gestione dei container'],
						['part', 'Solo con moduli di terzi'],
					],
				},
				{
					label: 'Deploy da git',
					cells: [
						['full', 'Pipeline a passi, webhook, rollback e log'],
						['part', 'Estensione Git con webhook e comandi post-deploy'],
						['part', 'Un file .cpanel.yml; automatico al push solo per i repository creati nel pannello; niente webhook né rollback'],
						['none', 'Non integrato'],
					],
				},
				{
					label: 'HTTPS e proxy',
					cells: [
						['full', 'Caddy gestito, HTTPS automatico, rotte controllate prima di andare online'],
						['part', 'Let’s Encrypt integrato'],
						['part', 'AutoSSL'],
						['part', 'Let’s Encrypt integrato, proxy da configurare a mano'],
					],
				},
				{
					label: 'Backup',
					cells: [
						['full', 'restic cifrato, per sito, con ripristino dal pannello'],
						['part', 'Backup integrato; quelli pianificati su storage remoto sono una funzione premium'],
						['part', 'Backup integrato di WHM'],
						['part', 'Modulo per i file di configurazione e il filesystem'],
					],
				},
				{
					label: 'Destinazioni dei backup',
					cells: [
						['', 'Cartella locale, SFTP (con la chiave dell’host fissata), Amazon S3 e S3-compatibili, Backblaze B2, Google Cloud Storage'],
						['', 'FTP(S); S3 e SFTP con estensioni'],
						['', 'Amazon S3 e S3-compatibili, Backblaze B2, Google Drive, SFTP, FTP, Rsync, WebDAV, una cartella locale'],
						['', 'Cartella locale, FTP, SSH'],
					],
				},
				{
					label: 'Aggiornamento immagini',
					cells: [
						['full', 'Controllo ogni sei ore, aggiornamento su richiesta'],
						['none', 'Nessun controllo: il container si ricrea a mano'],
						['none', 'Nessuna gestione dei container'],
						['none', 'Non integrato'],
					],
				},
				{
					label: 'Email, DNS, hosting multi-cliente',
					cells: [
						['none', 'Non è il suo scopo'],
						['full', 'Nativo'],
						['full', 'Nativo'],
						['part', 'Con moduli'],
					],
				},
				{
					label: 'Siti PHP e WordPress',
					cells: [
						['none', 'Se ci sono, girano in un container'],
						['full', 'Nativo'],
						['full', 'Nativo'],
						['part', 'Con moduli'],
					],
				},
				{
					label: 'Installazione',
					cells: [
						['', 'Un solo binario, nessun agente, amd64 e arm64'],
						['', 'Suite completa'],
						['', 'Suite completa, su un AlmaLinux, CloudLinux o Ubuntu 24.04 appena installato; niente ARM'],
						['', 'Pacchetto con moduli'],
					],
				},
			],
			legend: { full: 'Nativo, centrale nel prodotto', part: 'Parziale: un’estensione, un modulo o a mano', none: 'Non è il suo scopo' },
			how: 'Se ospiti siti PHP per dei clienti, con caselle email e DNS, scegli Plesk o cPanel. Se amministri un server in generale, Webmin è un buon punto di partenza. Se il tuo server esegue container e vuoi deploy, HTTPS e backup in un posto solo, scegli Sirio.',
			verified: 'Verificato a novembre 2026 sulla documentazione di ciascun pannello. Escono spesso nuove versioni: se qualcosa qui è superato, scrivici.',
		},
	},
};

export function featuresUrl(locale: 'en' | 'it', id?: string) {
	return `${locale === 'it' ? '/it' : ''}/features/${id ? `#${id}` : ''}`;
}
