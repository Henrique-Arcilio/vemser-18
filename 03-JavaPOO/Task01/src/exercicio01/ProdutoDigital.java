package exercicio01;

public class ProdutoDigital extends Produto {

    private double tamanhoArquivoMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    @Override
    public double calcularPrecoFinal() {

        if(getTamanhoArquivoMB() <= 30) {
            return getPrecoBase();
        }

        double tamanhoExcedente = getTamanhoArquivoMB() - 30;

        double taxaPorExcedente = getPrecoBase() * (tamanhoExcedente/100);

        return getPrecoBase() + taxaPorExcedente;

    }

    @Override
    public String toString() {
        return super.toString() + "\n" +
                "Tamanho do Arquivo: " +
                tamanhoArquivoMB + " MB" + "\n" +
                String.format("Preço Final: R$%.2f ", calcularPrecoFinal());
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

}
