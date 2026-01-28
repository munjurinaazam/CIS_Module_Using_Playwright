const { ImapFlow } = require('imapflow');

class EmailHelper {
    constructor() {
        this.client = new ImapFlow({
            host: 'outlook.office365.com',
            port: 993,
            secure: true,
            auth: {
                user: 'munjurina.azam@green-delta.com',
                pass: '12345678',
            },
            logger: false,
        });
    }

    async getResetPasswordLink() {
        console.log('Connecting to IMAP...');
        await this.client.connect();
        console.log('Connected to IMAP.');

        // Select the INBOX
        console.log('Locking INBOX...');
        let lock = await this.client.getMailboxLock('INBOX');
        try {
            console.log('Searching for Reset Password emails...');
            // Search for the latest email with "Reset Password" in the subject
            // We look for unseen or recent emails. For robustness, let's search for all that match and pick the last one.
            const messages = await this.client.search({ subject: 'Reset Password' });
            console.log(`Found ${messages.length} messages.`);

            if (messages.length === 0) {
                throw new Error('No reset password email found.');
            }

            // Get the last message (latest)
            const lastMsgId = messages[messages.length - 1];
            const message = await this.client.fetchOne(lastMsgId, { source: true });

            const body = message.source.toString();

            // Regex to find the reset URL
            // Adjust the regex based on the actual URL structure in the email
            const urlRegex = /https:\/\/cisqatest\.green-delta\.com\/auth\/password-reset\?code=[A-Z0-9]+/g;
            const matches = body.match(urlRegex);

            if (!matches || matches.length === 0) {
                throw new Error('Reset link not found in email body.');
            }

            // Return the most recent link found in that email
            return matches[matches.length - 1];
        } finally {
            lock.release();
            await this.client.logout();
        }
    }
}

module.exports = new EmailHelper();
