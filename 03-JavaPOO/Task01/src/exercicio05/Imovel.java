package exercicio05;

public class Imovel {
    private String endereco;
    private double areaTotal;
    private double valorBase;

    public Imovel(String endereco, double areaTotal, double valorBase) {
        this.endereco = endereco;
        this.areaTotal = areaTotal;
        this.valorBase = valorBase;
    }

    public double calcularValorTotalLocacao(){
        return getValorBase();
    }

    public String getEndereco() {
        return endereco;
    }

    public double getAreaTotal() {
        return areaTotal;
    }

    public double getValorBase() {
        return valorBase;
    }
}
