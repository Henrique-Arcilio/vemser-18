package exercicio02;

public class Caminhao extends Veiculo{
    private double capacidadeCargaToneladas;
    private byte quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, byte quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        double taxaPorTonelada = capacidadeCargaToneladas * 70;
        double taxaPorEixo = quantidadeEixos * 100;

        return getPrecoBase() + taxaPorTonelada + taxaPorEixo;
    }

    @Override
    public String toString() {
        return super.toString() +
                "\nCapacidade de Carga (toneladas): " + capacidadeCargaToneladas +
                "\nQuantidade de Eixos: " + quantidadeEixos +
                String.format("\nPreço com Imposto: R$%.2f", calcularImposto());
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public void setCapacidadeCargaToneladas(double capacidadeCargaToneladas) {
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
    }

    public byte getQuantidadeEixos() {
        return quantidadeEixos;
    }

    public void setQuantidadeEixos(byte quantidadeEixos) {
        this.quantidadeEixos = quantidadeEixos;
    }
}
