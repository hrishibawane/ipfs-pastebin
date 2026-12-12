const IPFS = require('ipfs-api');

const host = process.env.IPFS_HOST || 'ipfs.infura.io';
const port = process.env.IPFS_PORT || '5001';
const protocol = process.env.IPFS_PROTOCOL || 'https';

const ipfs = new IPFS({ host: host, port: port, protocol: protocol });

//run with local daemon
// const ipfsApi = require('ipfs-api');
// const ipfs = new ipfsApi('localhost', '5001', {protocol:'http'});

module.exports = ipfs;
