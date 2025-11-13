//Apresentação Aula sobre padrão de projeto: Observer
//OBJETIVO: Explicar sobre esse padrão de projeto e como pode ser implementado

//==========================================================================


//Exemplo pratico estação Metereologica
class estacaoMeteorologica {
    constructor() {
        this.observadores = [];
        this.temperatura = 0;
    }

    //Adiciona(ATTACH) observadores em uma lista
    attach(observador) {
        if (this.observadores.includes(observador)) {
            console.log("OBSERVADOR JA CADASTRADO!!!");
            return;
        } else {
            this.observadores.push(observador);
            console.log(`Observador ${observador.nomedisplay} cadastrado`);
        }
    }
    //Remove(DETACH) observadores de uma lista
    detach(observador) {
        const index = this.observadores.indexOf(observador);
        if (index === -1) {
            console.log("Observador não encontrado");
            return;
        }
        this.observadores.splice(index, 1);
        console.log(`Observador ${observador.nomedisplay} removido com sucesso`)
    }
    //Notifica observadores sobre a temperatura nova
    notify() {
        this.observadores.forEach(obs => {
            obs.update(this.temperatura)
            console.log(`Temperatura alterada em ${obs.nomedisplay}`)
        });
    }
    //Notifica nova temperatura e notifica observadores
    setTemperatura(v) {
        console.log(`Temperatura registrada: ${v}`);
        this.temperatura = v;
        this.notify();
    }
}

class displayTemperatura {

    constructor(nome) {
        this.nomedisplay = nome;
    }
    //Metodo chamado quando ha atualização
    update(temperatura) {
    }
}

//========Funcionamento do codigo============

const estacaoM = new estacaoMeteorologica

//criação dos observadores
const displayTemperatura1 = new displayTemperatura(`Display Principal: `)
const displayTemperatura2 = new displayTemperatura(`Display temperatura 2: `);

//Anexa os observadores no sistema
//estacaoM.attach(displayTemperatura1);
//estacaoM.attach(displayTemperatura2);

//notifica alterações na temperatura para o sistema
//estacaoM.setTemperatura(25);

//estacaoM.setTemperatura(30);

//Faz a remoção de algum observador do sistema
//estacaoM.detach(displayTemperatura2);

//notifca a nova temperatura registrada
//estacaoM.setTemperatura(26);   
