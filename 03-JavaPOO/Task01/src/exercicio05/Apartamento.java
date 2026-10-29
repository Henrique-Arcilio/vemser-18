package exercicio05;

public class Apartamento extends Imovel{
    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(String endereco, double areaTotal, double valorBase, int numeroAndar, double valorCondominio) {
        super(endereco, areaTotal, valorBase);
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    @Override
    public double calcularValorTotalLocacao() {
        return super.calcularValorTotalLocacao() + getValorCondominio();
    }

    @Override
    public String toString() {
        return super.toString() + "\n" +
                "Andar: " + numeroAndar + "\n" +
                "Valor: R$ " + valorCondominio + "\n";
    }

    public int getNumeroAndar() {
        return numeroAndar;
    }

    public double getValorCondominio() {
        return valorCondominio;
    }
}
