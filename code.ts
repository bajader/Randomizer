figma.showUI(__html__, { width: 300, height: 300, themeColors: true });

figma.ui.onmessage = (msg) => {
  if (msg.type === 'resize') {
    figma.ui.resize(msg.width, msg.height);
    return;
  }

  if (msg.type === 'randomize') {
    const config = msg.config;
    const targets: SceneNode[] = [];

    // Helper to collect targets
    for (const node of figma.currentPage.selection) {
      if (!config.ignoreChildren && (node.type === 'FRAME' || node.type === 'GROUP' || node.type === 'SECTION') && 'children' in node) {
        targets.push(...node.children);
      } else {
        targets.push(node);
      }
    }

    if (targets.length === 0) {
      figma.notify('No suitable elements found to randomize');
      return;
    }

    let modifiedCount = 0;

    for (const node of targets) {
      // 1. Randomise Position
      if (config.position) {
        if ('x' in node && 'y' in node) {
          if (config.positionMode === 'absolute' && node.parent && 'width' in node.parent && 'height' in node.parent) {
            const parentW = node.parent.width;
            const parentH = node.parent.height;
            const nodeW = node.width;
            const nodeH = node.height;

            const maxX = Math.max(0, parentW - nodeW);
            const maxY = Math.max(0, parentH - nodeH);

            node.x = randomRange(0, maxX);
            node.y = randomRange(0, maxY);

          } else {
            const range = config.positionRange || 50;
            const jitterX = randomRange(-range, range);
            const jitterY = randomRange(-range, range);
            node.x += jitterX;
            node.y += jitterY;
          }
        }
      }

      // 2. Randomise Rotation (Matrix-based Center Rotation)
      if (config.rotation) {
        if ('relativeTransform' in node && 'width' in node && 'height' in node && 'rotation' in node) {
          const currentRot = node.rotation;
          const range = config.rotationRange;
          const randomRot = randomRange(-range, range);
          const newRot = currentRot + randomRot;

          const theta = newRot * (Math.PI / 180);
          const cos = Math.cos(theta);
          const sin = Math.sin(theta);

          const t = node.relativeTransform;
          const w = node.width;
          const h = node.height;

          const cx = t[0][0] * (w / 2) + t[0][1] * (h / 2) + t[0][2];
          const cy = t[1][0] * (w / 2) + t[1][1] * (h / 2) + t[1][2];

          const new_a = Math.cos(theta);
          const new_b = Math.sin(theta) * -1;
          const new_c = Math.sin(theta);
          const new_d = Math.cos(theta);

          const new_tx = cx - (new_a * (w / 2) + new_b * (h / 2));
          const new_ty = cy - (new_c * (w / 2) + new_d * (h / 2));

          node.relativeTransform = [
            [new_a, new_b, new_tx],
            [new_c, new_d, new_ty]
          ];
        }
      }

      // 3. Randomise Opacity
      if (config.opacity) {
        if ('opacity' in node) {
          const randomOpacity = randomRange(config.opacityMin, config.opacityMax);
          node.opacity = Math.max(0, Math.min(1, randomOpacity));
        }
      }

      // 4. Randomise Size (Center Scaling with Matrix correction)
      if (config.size) {
        if ('resize' in node && 'width' in node && 'height' in node && 'relativeTransform' in node) {
          const scale = randomRange(config.sizeMin, config.sizeMax);

          const currentW = node.width;
          const currentH = node.height;

          const t = node.relativeTransform;
          const cx = t[0][0] * (currentW / 2) + t[0][1] * (currentH / 2) + t[0][2];
          const cy = t[1][0] * (currentW / 2) + t[1][1] * (currentH / 2) + t[1][2];

          const newW = currentW * scale;
          const newH = currentH * scale;

          try {
            node.resize(newW, newH);

            const tNew = node.relativeTransform;
            const newCx = tNew[0][0] * (newW / 2) + tNew[0][1] * (newH / 2) + tNew[0][2];
            const newCy = tNew[1][0] * (newW / 2) + tNew[1][1] * (newH / 2) + tNew[1][2];

            node.x += (cx - newCx);
            node.y += (cy - newCy);

          } catch (err) {
            console.log('Could not resize node', node.name, err);
          }
        }
      }

      modifiedCount++;
    }
  }
};

function randomRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}
