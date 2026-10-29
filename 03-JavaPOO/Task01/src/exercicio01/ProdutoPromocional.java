package exercicio01;

public class ProdutoPromocional extends Produto{

    private double percentualDescontoFixo;

    public ProdutoPromocional(String nome, double precoBase, double percentualDescontoFixo) {
        super(nome, precoBase);
        this.percentualDescontoFixo = percentualDescontoFixo;
    }

    @Override
    public double calcularPrecoFinal() {
        return  getPrecoBase() + getPrecoBase() * getPercentualDescontoFixo();
    }

    @Override
    public String toString() {
        return super.toString() + "\n" +
                "Percentual de Desconto: " +
                (percentualDescontoFixo * 100) + "%" + "\n" +
                String.format("Preço Final: R$%.2f ", calcularPrecoFinal());
    }

    public double getPercentualDescontoFixo() {
        return percentualDescontoFixo;
    }
}
