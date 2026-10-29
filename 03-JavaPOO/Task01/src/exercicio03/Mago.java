package exercicio03;

public class Mago extends Personagem {
    private int mana;

    public Mago(String nome, int vida, int nivel, int danoBase, int mana) {
        super(nome, vida, nivel, danoBase);
        this.mana = 100;
    }

    @Override
    public int atacar() {
        if(mana >= 25){
            mana -= 25;
            return super.atacar() * 2;
        }
        return super.atacar();
    }

    public int getMana() {
        return mana;
    }

    public void setMana(int mana) {
        this.mana = mana;
    }
}
