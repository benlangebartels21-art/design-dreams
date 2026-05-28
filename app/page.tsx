'use client';

import { useState } from 'react';
import { DesignType } from '@/lib/types';
import DesignTypeSelector from '@/components/DesignTypeSelector';
import Studio from '@/components/Studio';

export default function Home() {
  const [designType, setDesignType] = useState<DesignType | null>(null);

  if (!designType) {
    return <DesignTypeSelector onSelect={setDesignType} />;
  }

  return <Studio designType={designType} onChangeType={setDesignType} />;
}
