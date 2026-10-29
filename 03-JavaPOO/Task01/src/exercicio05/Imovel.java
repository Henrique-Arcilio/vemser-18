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

    @Override
    public String toString() {
        return "Endereço: " + endereco + "\n" +
                "Área total: " + areaTotal + " m²" + "\n" +
                String.format("Valor base: R$ %.2f", valorBase);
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
