package exercicio02;

public class Carro extends Veiculo{
    private byte quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, byte quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        double taxaPorPorta = quantidadePortas * 70;
        double taxaPorArCondicionado = temArCondicionado ? 300 : 0;
        return getPrecoBase() + taxaPorPorta + taxaPorArCondicionado;
    }

    @Override
    public String toString() {
        return super.toString() +
                "\nQuantidade de Portas: " + quantidadePortas +
                "\nTem Ar-Condicionado: " + temArCondicionado +
                String.format("\nPreço com Imposto: R$%.2f", calcularImposto());
    }

    public byte getQuantidadePortas() {
        return quantidadePortas;
    }

    public void setQuantidadePortas(byte quantidadePortas) {
        this.quantidadePortas = quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    public void setTemArCondicionado(boolean temArCondicionado) {
        this.temArCondicionado = temArCondicionado;
    }
}
