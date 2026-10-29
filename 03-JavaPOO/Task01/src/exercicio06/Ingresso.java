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

    @Override
    public String toString() {
        return "Nome do evento: " + nomeEvento + "\n" +
                "Preço base: R$" + precoBase + "\n";
    }

    public String getNomeEvento() {
        return nomeEvento;
    }

    public double getPrecoBase() {
        return precoBase;
    }
}
