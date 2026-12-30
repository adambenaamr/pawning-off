import * as THREE from "three";
import { color } from "three/src/nodes/tsl/TSLCore";

// Replace these with GLIF models later without changing the chess rules
const PIECE_HEIGHT = {
  pawn: 0.52,
  knight: 0.72,
  bishop: 0.82,
  rook: 0.7,
  queen: 0.98,
  king: 1.08,
};

/**
 * 
 * @param {string} color 
 * @returns Null
 */
function materialFor(color) {
  return new THREE.MeshStandardMaterial({
    color: color === "w" ? 0xf0eee6 : 0x303943,
    roughness: 0.48,
    metalness: 0.12,
  });
}

/**
 * 
 * @param {any} geometry 
 * @param {any} material 
 * @param {any} x 
 * @param {any} y 
 * @param {any} z 
 * @param {any} group 
 * @returns int
 */
function makePart(geometry, material, x, y, z, group) {
  const mesh = new THREE.Mesh(geometry, material);

  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  group.add(mesh);

  return mesh;
}

/**
 * 
 * @param {any} piece 
 */
export function createPieceMesh(piece) {
  const group = new THREE.Group();

  group.userData = {
    type: "piece",
    square: piece.square,
    color: piece.color,
    pieceType: piece.type,
  };
}

const material = materialFor(piece.color);
const base = new THREE.CylinderGeometry(0.28, 0.32, 0.1, 24);

makePart(base, material, 0, 0.06, 0, group);
