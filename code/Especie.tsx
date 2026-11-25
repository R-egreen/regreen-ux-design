/* re.green — elementos da espécie do produto (sistema gráfico do Brandbook).
   Copie para src/regreen/Especie.tsx. Requer src/regreen/especies.ts.
   A espécie vem da receita (regreen.tema.json › especie) e aparece no login E na área logada,
   sempre como decoração tom sobre tom — nunca atrás de tabela, gráfico, mapa ou formulário.
   Onde usar e quanto: references/temas.md §3.1. */
import type { CSSProperties } from 'react'
import { ESPECIES, type Especie } from './especies'

const mascara = (e: Especie, extra: CSSProperties): CSSProperties => ({
  WebkitMaskImage: `url(${ESPECIES[e].svg})`,
  maskImage: `url(${ESPECIES[e].svg})`,
  ...extra,
})

/** Padrão repetido da espécie, cobrindo o elemento pai (que precisa de `relative overflow-hidden`).
 *  `cor` deve ser um tom bem próximo do fundo (tom sobre tom). Use os tokens prontos:
 *  - login e sidebar Verde Mata: 'var(--rg-mata-700)'
 *  - sidebar de qualquer variação: 'var(--rg-sidebar-pattern)'
 *  - faixa clara na área logada: 'var(--rg-tema-tint)' sobre branco, ou 'var(--rg-creme-600)' sobre creme */
export function PadraoEspecie({
  especie,
  cor,
  tamanho = 120,
  className = '',
  style,
}: {
  especie: Especie
  cor: string
  tamanho?: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={mascara(especie, {
        background: cor,
        WebkitMaskRepeat: 'space',
        maskRepeat: 'space',
        WebkitMaskSize: `${tamanho}px auto`,
        maskSize: `${tamanho}px auto`,
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        ...style,
      })}
    />
  )
}

/** Um módulo isolado da espécie (estados vazios, boas-vindas, cabeçalho de seção vazia).
 *  Cores permitidas: Verde das Mudas, Verde Mata ou Branco Solar (ou a cor de tema em estado vazio). */
export function ModuloEspecie({
  especie,
  cor = 'var(--rg-mudas)',
  altura = 56,
  className = '',
}: {
  especie: Especie
  cor?: string
  altura?: number
  className?: string
}) {
  const p = ESPECIES[especie].proporcao
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 ${className}`}
      style={mascara(especie, {
        background: cor,
        height: altura,
        width: Math.round(altura * p),
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      })}
    />
  )
}

/** Módulo grande cortado no canto de um contêiner (sidebar, cabeçalho de boas-vindas, card de destaque).
 *  Fica preso ao canto e sai pela borda, como os padrões do Brandbook. O pai precisa de `relative overflow-hidden`. */
export function CantoEspecie({
  especie,
  cor,
  altura = 220,
  canto = 'inferior-direito',
}: {
  especie: Especie
  cor: string
  altura?: number
  canto?: 'inferior-direito' | 'inferior-esquerdo' | 'superior-direito'
}) {
  const pos: CSSProperties =
    canto === 'inferior-direito'
      ? { right: -altura * 0.25, bottom: -altura * 0.2 }
      : canto === 'inferior-esquerdo'
        ? { left: -altura * 0.25, bottom: -altura * 0.2 }
        : { right: -altura * 0.25, top: -altura * 0.2 }
  return (
    <span aria-hidden className="pointer-events-none absolute" style={pos}>
      <ModuloEspecie especie={especie} cor={cor} altura={altura} />
    </span>
  )
}
