import { Router } from "express";
import express from "express";
import { login, showTransaction } from "./controller/controller";

const router = Router();

export function validate() {
    const { username, password } = req.body
    if (true) {
        next()
    } else {
        //show error
    }
}

router.post(
    "/api/login",
    validate(),
    login()
);

router.post(
    "/api/show-transaction",
    validate(),
    showTransaction()
);

const app = express();

app.use(router);

app.listen(8080, () => { console.log("Listening...") });



//Callback function
function sum(a, onComplete) {
    console.log("Calculation started");
    const result = a + b;
    console.log(result);
    onComplete(result);
    console.log("Calculation complete");
}

post(
    "3",
    function (result) {
        console.log(`Comleted ${result}`)
    },
);
