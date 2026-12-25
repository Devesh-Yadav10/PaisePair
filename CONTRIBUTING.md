# Contributing to PaisePair

## Report a mismatch

Open a GitHub issue with the smallest fictional example that reproduces the problem. Include the two CSV tables, the date window, the expected result and what you saw. Mention your browser or Node.js version.

GitHub issues, pull requests and commit history are public. Never include invoices, bank exports, payment references, tax IDs or screenshots from real accounts. Invent new data for the example.

## Propose a change

1. Keep the shared matching engine in the script with the ID `engine` inside `PaisePair.html`. Both interfaces use it.
2. Add a small regression test to `test.cjs`. Make sure each input record still appears exactly once and a payment cannot be assigned twice.
3. Run `node --test test.cjs` using Node.js 24 or newer.
4. For interface changes, open the HTML file offline. Check the sample totals, filters, both example downloads, import, full export and reset.
5. Describe the previous result and the new behavior in the pull request. Use fictional data in any screenshots.

Keep the standalone page usable without a network connection, package installation, analytics or persistent storage.
