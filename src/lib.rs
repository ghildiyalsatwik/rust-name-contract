use borsh::{BorshDeserialize, BorshSerialize};
use solana_program::{account_info::{next_account_info, AccountInfo}, msg, pubkey::Pubkey, entrypoint, entrypoint::ProgramResult};

#[derive(BorshSerialize, BorshDeserialize)]
pub struct Name {

    pub name: String
}

entrypoint!(process_instruction);

pub fn process_instruction(
    
    _program_id: &Pubkey,

    accounts: &[AccountInfo],

    instruction_data: &[u8]

) -> ProgramResult {

    let account = next_account_info(&mut accounts.iter())?;

    let name = Name::try_from_slice(instruction_data)?;

    name.serialize(&mut *account.data.borrow_mut())?;

    msg!("Stored: {}", name.name);

    Ok(())

}