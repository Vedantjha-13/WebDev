//npm --version--> gives the version of the node
//npm init --> step by step initalization
//npm init -y --> eveything default
//npm create
//npm install <package name> --> local dependency
//npm install -g <global dependencies>

const _ = require('lodash')

const item = [1,[2,[3,[4]]]]
const newitem =_.flattenDeep(item)
console.log(newitem)