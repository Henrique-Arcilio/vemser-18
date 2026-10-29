package exercicio06;

public class Ingresso {
    private String nomeEvento;
    private double precoBase;

    public Ingresso(String nomeEvento, double precoBase) {
        this.nomeEvento = nomeEvento;
        this.precoBase = precoBase;
    }


    public double calcularPrecoFinal(){
        return getPrecoBase();
    }

    public String getNomeEvento() {
        return nomeEvento;
    }

    public double getPrecoBase() {
        return precoBase;
    }
}
