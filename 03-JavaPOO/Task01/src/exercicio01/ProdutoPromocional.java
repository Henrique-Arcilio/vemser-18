package exercicio01;

public class ProdutoPromocional extends Produto{
    private double percentualDescontoFixo;


    public ProdutoPromocional(String nome, double precoBase, double percentualDescontoFixo) {
        super(nome, precoBase);
        this.percentualDescontoFixo = percentualDescontoFixo;
    }

    public double getPercentualDescontoFixo() {
        return percentualDescontoFixo;
    }
}
