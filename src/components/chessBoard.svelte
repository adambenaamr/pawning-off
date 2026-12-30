<script>
  import { onMount } from "svelte";
  import * as THREE from "three";
  import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
  import { createPieceMesh } from "../lib/pieces";

  let host;
  let scene;
  let camera;
  let render;
  let controls;
  let boardGroup;
  let piecesGroup;
  let markerGroup;
  let animationId;
  let resizeObserver;
  let raycaster;
  let pointer;
  let squareMeshes = [];
  let pieceMeshes = [];
  let markerMeshes = [];
  let selectedSquare = null;

  let { game, selected, legalMoves, onSquareClick } = $props();

  // 1x1 square size
  const squareSize = 1;

  // Chess board file ranks
  const files = "abcedfgh";

  /**
   *
   * @param {string} square - The square to check
   */
  function squareToPosition(square) {
    const file = files.indexOf(square[0]);
    const rank = Number(square[1]) - 1;

    return {
      x: (file - 3.5) * squareSize,
      y: (3.5 - rank) * squareSize,
    };
  }

  /**
   *
   * @param {any} point
   */
  function positionToSquare(point) {
    const file = Math.floor(point.x / squareSize + 4);
    const rank = Math.floor(4 - point.z / squareSize);

    if (file < 0 || file > 7 || rank < 0 || rank > 7) {
      return null;
    }

    return `${files[file]}${rank + 1}`;
  }

  function buildBoard() {
    boardGroup = new THREE.Group();

    scene.add(boardGroup);

    const tileGeo = new THREE.BoxGeometry(squareSize, 0.12, squareSize);

    for (let rank = 0; rank < 8; rank++) {
      for (let file = 0; file < 8; file++) {
        const isLight = (file + rank) % 2 === 1;
        const mesh = new THREE.Mesh(
          tileGeo,
          new THREE.MeshStandardMaterial({
            color: isLight ? 0xd9d5ca : 0x58636c,
            roughness: 0.85,
          }),
        );

        mesh.position.set(
          (file - 3.5) * squareSize,
          -0.06,
          (3.5 - rank) * squareSize,
        );

        mesh.recieveShadow = true;
        mesh.userData = {
          type: "square",
          square: `${files[file]}${rank + 1}`,
        };

        boardGroup.add(mesh);
        squareMeshes.push(mesh);
      }
    }

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(8.35, 0.18, 8.35),
      new THREE.MeshStandardMaterial({
        color: 0x252b31,
        roughness: 0.65,
      }),
    );

    frame.position.y = -0.19;
    frame.recieveShadow = true;

    boardGroup.add(frame);

    piecesGroup = new THREE.Group();
    markerGroup = new THREE.Group();

    scene.add(piecesGroup, markerGroup);
  }

  /**
   *
   * @param {any} group
   */
  function clearGroup(group) {
    while (group.children.length) {
      const child = group.children.pop();

      if (!child) {
        break;
      }

      group.remove(child);

      child.traverse?.((node) => {
        if (node.geometry) {
          node.geometry.dispose();
        }

        if (node.material) {
          if (Array.isArray(node.material())) {
            node.material.forEach((m) => {
              m.dispose();
            });
          } else {
            node.material.dispose();
          }
        }
      });
    }
  }

  function syncPieces() {
    if (!piecesGroup) {
      return;
    }

    for (const mesh of pieceMeshes) {
      piecesGroup.remove(mesh);

      mesh.traverse((node) => {
        if (node.geometry) {
          node.geometry.dispose();
        }

        if (node.material) {
          if (Array.isArray(node.material)) {
            node.material.forEach((m) => {
              m.dispose();
            });
          }
        }
      });
    }

    pieceMeshes = [];

    for (const row of game.board()) {
      for (const piece of row) {
        if (!piece) {
          continue;
        }

        const square = `${files[game.board().indexOf(row)]}${8 - game.board().indexOf(row)}`;
      }
    }

    const board = game.board();

    board.forEach((row, rowIndex) => {
      row.forEach((piece, fileIndex) => {
        if (!piece) {
          return;
        }

        const square = `${files[fileIndex]}${8 - rowIndex}`;
        const mesh = createPieceMesh({ ...piece, square });
        const pos = squareToPosition(square);

        mesh.position.set(pos.x, 0, pos.z);
        piecesGroup.add(mesh);
        pieceMeshes.push(mesh);
      });
    });
  }
</script>
