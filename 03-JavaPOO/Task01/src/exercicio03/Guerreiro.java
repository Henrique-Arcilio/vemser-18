package exercicio03;

public class Guerreiro extends Personagem {
    private int armadura;

    public Guerreiro(String nome, int vida, int nivel, int danoBase, int armadura) {
        super(nome, vida, nivel, danoBase);
        this.armadura = armadura;
        this.armadura += getNivel() * 10;
    }

    @Override
    public void receberDano(int dano) {
        int danoRecebido = dano;

        if(armadura >= dano){
            armadura -= dano;
            danoRecebido = 0;
        } else {
            danoRecebido -= armadura;
            armadura = 0;
        }

        super.receberDano(danoRecebido);
    }

    public int getArmadura() {
        return armadura;
    }
}