class Atleta {
    constructor(nome, idade, peso, altura, notas){
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    calculaCategoria(idade){
        if(this.idade >= 9 && this.idade <= 11){
            return "Categoria: Infantil";
        }else if(this.idade >= 12 && this.idade <= 13){
            return "Categoria: Juvenil";
        }else if(this.idade >= 14 && this.idade <= 15){
            return "Categoria: Intermediário";
        }else if(this.idade >= 16 && this.idade <= 30){
            return "Categoria: Adulto";
        }else{
            return "Sem categoria";
        }
    }

    calculaIMC(){
        return this.peso / (this.altura * this.altura)
        
    }

    calculaMediaValida(){
        let notasOrdenadas = this.notas.slice().sort(function(a, b){
            return a - b;
        });

        let notasComputadas = notasOrdenadas.slice(1, 4);

        let soma = 0;
        notasComputadas.forEach(function(nota){
            soma += nota;
        });

        let media = soma / notasComputadas.length;

        return media;

    }

    obtemNomeAtleta(){
        return `Nome: ${this.nome}`;
    }

    obtemIdadeAtleta(){
        return `Idade: ${this.idade}`;
    }

    obtemPesoAtleta(){
        return `Peso: ${this.peso}`;
    }

    obtemAlturaAtleta(){
        return `Altura: ${this.altura}`;
    }

    obtemNotasAtleta(){
        return `Notas: ${this.notas}`;
    }

    obtemCategoria(){
        return this.calculaCategoria();
    }

    obtemIMC(){
        return `IMC: ${this.calculaIMC()}`;
    }

    obetemMediaValida(){
        return `Média válida: ${this.calculaMediaValida()}`;
    }

}

const atleta = new Atleta("Cesar Abascal",
    30, 80, 1.70,
    [10, 9.34, 8.42, 10, 7.88]);

    console.log(atleta.obtemNomeAtleta(atleta));
    console.log(atleta.obtemIdadeAtleta(atleta));
    console.log(atleta.obtemPesoAtleta(atleta));
    console.log(atleta.obtemAlturaAtleta(atleta));
    console.log(atleta.obtemNotasAtleta(atleta));
    console.log(atleta.obtemCategoria(atleta));
    console.log(atleta.obtemIMC(atleta));
    console.log(atleta.obetemMediaValida(atleta));
    