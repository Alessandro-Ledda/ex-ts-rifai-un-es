// tipizazzione chef
type Chef = {
  id: number;
  firstName: string;
  lastName: string;
  birthDate: string;
}

type Ricetta = {
  id: number;
  userId: number;
}

async function getChefBirthday(id: number | string): Promise<string> {

  let Ricetta: Ricetta;

  const rispostaRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);

  // risposta ricetta convertita in json
  const ricetta = await rispostaRicetta.json() as Ricetta;
  // verica console 
  console.log(ricetta);

  const rispostaChef = await fetch(` https://dummyjson.com/users/${ricetta.userId}`);
  // conversione rispost chef in formato json
  const chef = await rispostaChef.json() as Chef;
  console.log(chef);
  return chef.birthDate;

}

(async () => {
  try {
    const compleanno: string = await getChefBirthday(1);
    console.log("lo chef selezionato è nato il :", compleanno);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Errore", error.message);
    } else {
      console.error("Errore sconosciuto", error);
    }
  }
})();

// BONUS
//  Bonus 1
// Attualmente, se la prima richiesta non trova una ricetta, la seconda richiesta potrebbe comunque essere eseguita causando errori a cascata.
// Modifica getChefBirthday(id) per intercettare eventuali errori prima di fare la seconda richiesta.

async function getChefBirthday(id: number | string): Promise<string> {

  let ricetta;
  // gestione errori interni
  try {
    const rispostaRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
    // risposta ricetta convertita in json
    ricetta = await rispostaRicetta.json();
  } catch (error) {
    console.error(error);
    throw new Error(`non riesco a trovar ela ricetta selezionata con id ${id}`);
  }

  // ulteriore validazione 
  if (!ricetta) {
    throw new Error(`la cicetta con id ${id} non esiste`);
  }

  // verica console 
  console.log(ricetta);

  let chef;

  try {
    const rispostaChef = await fetch(` https://dummyjson.com/users/${ricetta.userId}`);
    // conversione rispost chef in formato json
    chef = await rispostaChef.json();
  } catch (error) {
    console.error(error);
    throw new Error(`non riesco a trovar elo chef con id ${id}`);
  }

  // ulteriore validazione
  if (!chef) {
    throw new Error(`lo chef con id ${id} non esiste`);
  }

  console.log(chef);
  return chef.birthDate;

}

(async () => {
  try {
    const compleanno = await getChefBirthday(1);
    console.log("lo chef selezionato è nato il :", compleanno);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Errore", error.message);
    } else {
      console.error("Errore sconosciuto", error);
    }
  }
})();

//  Bonus 2
// Utilizza la libreria dayjs per formattare la data di nascita nel formato giorno/mese/anno.
// Esempio di output atteso con formattazione 

async function getChefBirthday(id: number | string): Promise<string> {
  const rispostaRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
  // risposta ricetta convertita in json
  const ricetta = await rispostaRicetta.json() as Ricetta;
  // verica console 
  console.log(ricetta);
  const rispostaChef = await fetch(` https://dummyjson.com/users/${ricetta.userId}`);
  // conversione rispost chef in formato json
  const chef = await rispostaChef.json() as Chef;
  console.log(chef);
  const formattaData = dayjs(chef.birthDate).format("DD/MM/YYYY");
  return formattaData;

}

(async () => {
  try {
    const compleanno: string = await getChefBirthday(1);
    console.log("lo chef selezionato è nato il :", compleanno);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Errore", error.message);
    } else {
      console.error("Errore sconosciuto", error);
    }
  }
})();