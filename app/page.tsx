'use client'

import Hero from '@/components/Hero'
import ComoFunciona from '@/components/ComoFunciona'
import PorqueEscolher from '@/components/PorqueEscolher'
import Projetos from '@/components/Projetos'
import FormularioOrcamento from '@/components/FormularioOrcamento'
import MobilidadeEletrica from '@/components/MobilidadeEletrica'
import Depoimentos from '@/components/Depoimentos'
import CentroEducacional from '@/components/CentroEducacional'
import SobreNos from '@/components/SobreNos'
import Contato from '@/components/Contato'

export default function Home() {
  return (
    <>
      <Hero />
      <ComoFunciona />
      <PorqueEscolher />
      <Projetos />
      <FormularioOrcamento />
      <MobilidadeEletrica />
      <Depoimentos />
      <CentroEducacional />
      <SobreNos />
      <Contato />
    </>
  )
}

