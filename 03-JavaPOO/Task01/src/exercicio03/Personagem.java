package exercicio03;

public class Personagem {
    private String nome;
    private int vida;
    private int nivel;
    private int danoBase;

    public Personagem(String nome, int vida, int nivel, int danoBase) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
        this.danoBase = 10;
    }

    public void receberDano(int dano){
        setVida(getVida() - dano);
    }

    public int atacar(){
        return getDanoBase();
    }

    public String getNome() {
        return nome;
    }

    public int getNivel() {
        return nivel;
    }

    public void setNivel(int nivel) {
        this.nivel = nivel;
    }

    public int getVida() {
        return vida;
    }

    public void setVida(int vida) {
        this.vida = vida;
    }

    public int getDanoBase() {
        return danoBase;
    }
}
