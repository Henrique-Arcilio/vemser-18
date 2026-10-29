package exercicio06;

public class IngressoVIP extends Ingresso{
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        int valorOpenBar = 0;
        if(temOpenBar){
            valorOpenBar = 45;
        }
        return super.calcularPrecoFinal() + valorCamarote + valorOpenBar;
    }

    @Override
    public String toString() {
        return super.toString() + "\n" +
                "Valor do camarote: R$"+ valorCamarote + "\n" +
                "Tem open bar: " + (temOpenBar ? "Sim" : "Não");
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }
}
