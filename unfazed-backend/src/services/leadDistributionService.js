const Lead = require('../models/Lead');
module.exports = async function createLead(data) {
  return Lead.create(data);
};
