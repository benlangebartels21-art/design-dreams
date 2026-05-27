export type DesignType = 'car' | 'building' | 'furniture' | 'product' | 'structure';

export interface Design {
  id: string;
  name: string;
  type: DesignType;
  description: string;
  thumbnail?: string;
  createdAt: Date;
  updatedAt: Date;
  author?: string;
  isPublic: boolean;
  parameters: Record<string, any>;
}

export interface CarDesign {
  bodyLength: number;
  bodyWidth: number;
  bodyHeight: number;
  wheelRadius: number;
  wheelWidth: number;
  enginePower: number;
  mass: number;
  color: string;
}

export interface BuildingDesign {
  width: number;
  depth: number;
  height: number;
  floors: number;
  roofType: 'flat' | 'pitched' | 'dome';
  material: 'brick' | 'glass' | 'metal' | 'wood';
  color: string;
}

export interface FurnitureDesign {
  width: number;
  height: number;
  depth: number;
  material: 'wood' | 'metal' | 'fabric' | 'plastic';
  color: string;
}
