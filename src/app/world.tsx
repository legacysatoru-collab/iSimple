
import { GLView } from 'expo-gl';
import { StyleSheet, Text, View } from 'react-native';
import * as THREE from 'three';

export default function ErbilWorld() {
  const onContextCreate = (gl: any) => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x9bc9e8);

    const camera = new THREE.PerspectiveCamera(
      60,
      gl.drawingBufferWidth / gl.drawingBufferHeight,
      0.1,
      1000
    );

    camera.position.set(24, 22, 28);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      context: gl,
      antialias: true,
    });

    renderer.setSize(
      gl.drawingBufferWidth,
      gl.drawingBufferHeight
    );

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    const sun = new THREE.DirectionalLight(0xffffff, 2);
    sun.position.set(10, 30, 10);
    scene.add(sun);

    function building(
      x: number,
      z: number,
      width: number,
      height: number,
      color: number
    ) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, width),
        new THREE.MeshStandardMaterial({ color })
      );
      mesh.position.set(x, height / 2, z);
      scene.add(mesh);
    }

    // Ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.MeshStandardMaterial({ color: 0x88a978 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    // Main roads
    function road(x: number, z: number, w: number, h: number) {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshStandardMaterial({ color: 0x55575b })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, 0.04, z);
      scene.add(mesh);
    }

    road(0, 0, 8, 100);
    road(0, 0, 100, 8);

    // Erbil Citadel - prototype
    building(0, -2, 15, 4, 0xc6a477);

    // Buildings around the city
    for (let x = -35; x <= 35; x += 12) {
      for (let z = -35; z <= 35; z += 12) {
        if (Math.abs(x) < 8 || Math.abs(z) < 8) continue;
        building(
          x,
          z,
          6,
          3 + Math.random() * 5,
          0xd4c6ad
        );
      }
    }

    // Sami Abdulrahman Park - green area
    const park = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 22),
      new THREE.MeshStandardMaterial({ color: 0x3e9859 })
    );
    park.rotation.x = -Math.PI / 2;
    park.position.set(-25, 0.08, 20);
    scene.add(park);

    // Trees
    for (let i = 0; i < 18; i++) {
      const x = -34 + Math.random() * 18;
      const z = 12 + Math.random() * 18;

      const tree = new THREE.Mesh(
        new THREE.ConeGeometry(1.2, 3, 8),
        new THREE.MeshStandardMaterial({ color: 0x176b39 })
      );
      tree.position.set(x, 1.5, z);
      scene.add(tree);
    }

    // Mosque dome - prototype
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(2, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0x35a9a0 })
    );
    dome.position.set(23, 2, -20);
    dome.scale.y = 0.7;
    scene.add(dome);

    // Mosque building
    building(23, -20, 9, 4, 0xe9dfcc);

    // Minarets
    for (const x of [19, 27]) {
      const tower = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.7, 9, 12),
        new THREE.MeshStandardMaterial({ color: 0xe8ddc9 })
      );
      tower.position.set(x, 4.5, -20);
      scene.add(tower);
    }

    const render = () => {
      requestAnimationFrame(render);
      renderer.render(scene, camera);
      gl.endFrameEXP();
    };

    render();
  };

  return (
    <View style={styles.container}>
      <GLView
        style={styles.gl}
        onContextCreate={onContextCreate}
      />
      <View style={styles.header}>
        <Text style={styles.title}>iSimple — ERBIL WORLD</Text>
        <Text style={styles.subtitle}>3D Open World Prototype</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9bc9e8',
  },
  gl: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 55,
    alignSelf: 'center',
    backgroundColor: '#171522dd',
    padding: 15,
    borderRadius: 14,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#c8b5ff',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
});
