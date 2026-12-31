console.log("RunWitness synthetic main A");
if (process.env.INPUT_FAIL === "true") process.exitCode = 1;
if (process.env.INPUT_WAIT === "true") setTimeout(() => {}, 100000);
