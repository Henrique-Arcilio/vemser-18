package exercicio01;

public class ProdutoFisico extends Produto {

    private double peso;
    private double taxaFrete;

    public ProdutoFisico(String nome, double precoBase, double peso, double taxaFrete) {
        super(nome, precoBase);
        this.peso = peso;
        this.taxaFrete = taxaFrete;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + getPeso() * getTaxaFrete();
    }

    @Override
    public String toString() {
        return super.toString() + "\n" +
                "Peso: " + peso + "KG" + "\n" +
                "Taxa de Frete (por KG): " + "R$" + taxaFrete + "\n" +
                String.format("Preço Final: R$%.2f ", calcularPrecoFinal());
    }

    public double getPeso() {
        return peso;
    }

    public double getTaxaFrete() {
        return taxaFrete;
    }
}
