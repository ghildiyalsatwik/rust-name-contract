import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey, sendAndConfirmTransaction, SystemProgram, Transaction, TransactionInstruction } from "@solana/web3.js";
import * as borsh from "borsh";

class Name {

    name: string;

    constructor(name: string) {

        this.name = name
    }
}

const schema: borsh.Schema = {

    struct: {

        name: 'string'

    }
}

const data = new Name("Satwik")

const instructionData = borsh.serialize(schema, data)

const userAccount = Keypair.generate()

const dataAccount = Keypair.generate()

const programId = new PublicKey("97ypQLeBECBesf7W5tzUEApyb5FJx5enmEgNj7697jjb")

const connection = new Connection("http://127.0.0.1:8899")

const res = await connection.requestAirdrop(userAccount.publicKey, 2 * LAMPORTS_PER_SOL)

await connection.confirmTransaction(res)

const balance = await connection.getBalance(userAccount.publicKey)

console.log("Balance: ", balance/1e9)

const lamports = await connection.getMinimumBalanceForRentExemption(instructionData.length)

const createDataAccountIx = SystemProgram.createAccount({

    fromPubkey: userAccount.publicKey,

    newAccountPubkey: dataAccount.publicKey,

    space: instructionData.length,

    lamports,

    programId
})

const instruction = new TransactionInstruction({

    keys: [{pubkey: dataAccount.publicKey, isSigner: false, isWritable: true}],

    programId,

    data: Buffer.from(instructionData)

})


const tx = new Transaction().add(createDataAccountIx, instruction)

await sendAndConfirmTransaction(connection, tx, [userAccount, dataAccount])

console.log(dataAccount.publicKey.toBase58())