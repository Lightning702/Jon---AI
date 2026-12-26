import * as THREE from 'three';

const C = THREE.ShaderChunk;
C.lights_fragment_begin = C.lights_fragment_begin.replace('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )', `#if defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS == 3 ) && defined( RE_Direct )
	getDirectionalLightInfo( directionalLights[ 0 ], directLight );
	if ( receiveShadow ) {
		vec3 ks0 = vDirectionalShadowCoord[ 0 ].xyz / vDirectionalShadowCoord[ 0 ].w, ks1 = vDirectionalShadowCoord[ 1 ].xyz / vDirectionalShadowCoord[ 1 ].w, ks2 = vDirectionalShadowCoord[ 2 ].xyz / vDirectionalShadowCoord[ 2 ].w;
		vec2 kd0 = abs( ks0.xy - 0.5 ), kd1 = abs( ks1.xy - 0.5 ), kd2 = abs( ks2.xy - 0.5 );
		float ka = smoothstep( 0.42, 0.485, max( kd0.x, kd0.y ) ), kb = smoothstep( 0.42, 0.485, max( kd1.x, kd1.y ) ), kc = smoothstep( 0.4, 0.49, max( kd2.x, kd2.y ) );
		float schattenwert = 1.0;
		if ( kc < 1.0 && kb > 0.0 ) schattenwert = mix( getShadow( directionalShadowMap[ 2 ], directionalLightShadows[ 2 ].shadowMapSize, 1.0, directionalLightShadows[ 2 ].shadowBias, 1.0, vDirectionalShadowCoord[ 2 ] ), 1.0, kc );
		if ( kb < 1.0 && ka > 0.0 ) schattenwert = mix( getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, 1.0, directionalLightShadows[ 1 ].shadowBias, 1.0, vDirectionalShadowCoord[ 1 ] ), schattenwert, kb );
		if ( ka < 1.0 ) schattenwert = mix( getShadow( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, 1.0, directionalLightShadows[ 0 ].shadowBias, 1.0, vDirectionalShadowCoord[ 0 ] ), schattenwert, ka );
		directLight.color *= schattenwert;
	}
	RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`);
export const STUFE = [null, [1024, [38]], [2048, [52]], [2048, [20, 70, 250]], [3072, [22, 80, 330]], [4096, [24, 95, 420]]];
