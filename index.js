// Classe genérica de um herói inspirado no Free Fire
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    switch (this.tipo) {
      case "rushador":
        ataque = "MP40 em ataque rápido";
        break;

      case "guerreiro":
        ataque = "katana em combate corpo a corpo";
        break;

      case "explosivo":
        ataque = "drone com míssil explosivo 💥";
        break;

      case "suporte":
        ataque = "habilidade de recarga rápida";
        break;

      default:
        ataque = "ataque básico";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// Personagens do Free Fire
const kelly = new Heroi("Kelly", 21, "rushador");
const hayato = new Heroi("Hayato", 26, "guerreiro");
const homer = new Heroi("Homer", 30, "explosivo");
const luna = new Heroi("Luna", 22, "suporte");

// Executando os ataques
kelly.atacar();
hayato.atacar();
homer.atacar();
luna.atacar();
