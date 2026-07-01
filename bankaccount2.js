const fs = require("fs"); 
class BankAccount {
    constructor() {
        this.account = JSON.parse(fs.readFileSync("accountdetails.json", "utf8"))
    }
    CreditAmount(AccountNumber, Amount) {
        const acc = this.account.find(acc.AccNo = AccountNumber);
        if (!acc.is_active) {
            console.log("Account is inactive");
            return;
        }
        else {
            return this.account += Amount;
        }
        fs.writeFileSync("accountdetails.json", JSON.stringify(this.account), "utf8");
    }
    DebitAmount(AccountNumber, Amount) {
        const acc = this.account.find(acc.AccNo = AccountNumber);
        if (!acc.is_active) {
            console.log("Account is inactive");
            return;
        }
        else {
            return this.account = this.account - Amount;
        }
        fs.writeFileSync("accountdetails.json", JSON.stringify(this.account), "utf8");
    }
    Transer(AccountNumber, Amount) {
        const acc = this.account.find(acc.AccNo = AccountNumber);
        const Sender = this.account.find(acc.AccNo = AccountNumber);
        const Receiver = this.account.find(acc.AccNo = AccountNumber);
        if (Sender == Receiver) {
            console.log("Transfers to oneself not allowed");
            return;
        }
        else {
            return this.account = this.account - Amount;
        }
        fs.writeFileSync("accountdetails.json", JSON.stringify(this.account), "utf8");
    }
    GetBalance(AccountNumber) {
        const acc = this.account.find(acc.AccNo = AccountNumber);
        if (!acc.is_active) {
            console.log("Account is inactive");
            return;
        }
        else {
            return acc
        }
    }
}   