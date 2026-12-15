// Escapes user input before it goes into new RegExp(...)
// so something like "(((" or "a.*" can't break or hang the query.
module.exports = (text = '') => String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
