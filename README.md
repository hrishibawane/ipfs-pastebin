# IPFS Pastebin

Pastebin to share and store code/text through IPFS - A peer-to-peer hypermedia protocol

Check out: [https://ipfs-pastebin.herokuapp.com/](https://ipfs-pastebin.herokuapp.com/)

Key Points:
- Works same as pastebin (copy-paste your content and share the generated key from url with whom you want to share the content)
- Significantly faster
- No data loss

## IPFS CID

New pastes are stored using CIDv1. Existing pastes can still be opened by hash.

## Cloudron

This repository includes a `CloudronManifest.json`, `Dockerfile`, and `start.sh` for packaging on Cloudron.

The IPFS API endpoint can be configured with environment variables:

- `IPFS_HOST` (default: `ipfs.infura.io`)
- `IPFS_PORT` (default: `5001`)
- `IPFS_PROTOCOL` (default: `https`)
