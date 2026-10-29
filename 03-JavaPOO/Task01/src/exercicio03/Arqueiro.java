package exercicio03;

public class Arqueiro extends Personagem {

    public Arqueiro(String nome, int vida, int nivel, int danoBase) {
        super(nome, vida, nivel, danoBase);
    }

    @Override
    public int atacar() {
        double percentualAleatorio = Math.random();

        if(percentualAleatorio >= 0.5){
            return super.atacar() * getNivel();
        }
        return super.atacar();

    }
}