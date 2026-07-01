class BankAccount {
    constructor(InitialBalance) {
        this.Balance = InitialBalance 
        if (InitialBalance >= 0) {
            console.log('Balance available');
        } else if (InitialBalance < 0) {
            console.log('No available balance');
            return;
        }
    }
    CreditAmount(Amount) {
        if (Amount <= 0 || typeof Amount == NaN) {
            console.log('Please enter a valid number'); 
        }
        else {
            return this.Initialbalance += Amount;
        }
    }
    DebitAmount(Amount) {
        if (Amount <= 0 || typeof Amount == NaN) {
            console.log('Please enter a valid number'); 
        }
        if (Amount > this.InitialBalance) {
            console.log("Debit amount exceeds account balance"); 
        }
        else {
            return this.InitialBalance = this.InitialBalance - Amount;
        }
    }
    GetBalance() {
        return this.InitialBalance
    }
}
let UserUche = new BankAccount(500); 
UserUche.CreditAmount(2000); 
UserUche.DebitAmount(2000); 
console.log(UserUche.GetBalance()) 

let UserUC = new BankAccount(-57); 
UserUC.CreditAmount(89); 
UserUC.DebitAmount(1000); 
console.log(UserUC.GetBalance());