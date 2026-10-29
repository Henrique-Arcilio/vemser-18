package exercicio03;

public class Guerreiro extends Personagem {
    private int armadura;

    public Guerreiro(String nome, int vida, int nivel, int danoBase, int armadura) {
        super(nome, vida, nivel, danoBase);
        this.armadura = armadura;
    }

    public int getArmadura() {
        return armadura;
    }
}