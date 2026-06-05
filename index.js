// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from './databases.js';

async function getUserData(id) {
	let start = new Date();
	const dbs = {
		db1: db1,
		db2: db2,
		db3: db3,
	};

	const errMsgs = {
		1: 'Id must be a number!',
		2: 'Id must be between 1 and 10 (inclusive).',
	};

	try {
		if (typeof id !== 'number') throw new Error(errMsgs[1]);
		if (id < 1 || id > 10) throw new Error(errMsgs[2]);
	} catch (e) {
		console.log(e.message);
		return e.message;
	}

	const [dbId, userPersonalInfo] = await Promise.all([central(id), vault(id)]);

	let userWorkInfo;
	if (id >= 1 && id <= 4) {
		userWorkInfo = await dbs[dbId](id);
	} else if (id >= 5 && id <= 7) {
		userWorkInfo = await dbs[dbId](id);
	} else if (id >= 8 && id <= 10) {
		userWorkInfo = await dbs[dbId](id);
	}

	let end = new Date();
	console.log(end - start); // Multiple tests ranged from 100 - 120ms
	console.log({ ...{ id }, ...userPersonalInfo, ...userWorkInfo });
	return { ...{ id }, ...userPersonalInfo, ...userWorkInfo };
}

// Tests (Valid Numbers)
// db1
getUserData(1);
// getUserData(2);
// getUserData(3);
// getUserData(4);

// db2
// getUserData(5);
// getUserData(6);
// getUserData(7);

// db3
// getUserData(8);
// getUserData(9);
// getUserData(10);

// Tests (Invalid Numbers)
// getUserData(-1);
// getUserData(11);

// Tests (Invalid types)
// getUserData('1');
// getUserData({ 1: 1 });
// getUserData([1]);
// getUserData(true);
// getUserData(false);
// getUserData(null);
// getUserData(undefined);
