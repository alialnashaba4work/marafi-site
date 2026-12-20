
function asmFunc(imports) {
 var buffer = new ArrayBuffer(29818880);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var __stack_pointer = 1048576;
 function input() {
  return 1048576;
 }
 
 function lighting() {
  return 3448576;
 }
 
 function loadModel($0) {
  $0 = $0 | 0;
  var $1 = 0, $2 = 0, $3 = 0, $4 = 0, $5 = 0, $6 = 0, $7 = 0, $8 = 0;
  $1 = Math_imul($0, 3040008);
  $5 = $1 + 6040576 | 0;
  $3 = HEAP32[262144];
  HEAP32[$5 >> 2] = $3;
  $6 = $1 + 6040580 | 0;
  $1 = HEAP32[262145];
  HEAP32[$6 >> 2] = $1;
  block : {
   if (($3 | 0) > 8e4) {
    break block
   }
   if (($1 | 0) > 12e4) {
    break block
   }
   if ($3) {
    $3 = Math_imul($3, 20);
    $4 = Math_imul($0, 3040008) + 6040576 | 0;
    while (1) {
     $1 = $2 + $4 | 0;
     HEAP8[$1 + 8 | 0] = HEAPU8[$2 + 1048584 | 0];
     HEAP8[$1 + 9 | 0] = HEAPU8[$2 + 1048585 | 0];
     HEAP8[$1 + 10 | 0] = HEAPU8[$2 + 1048586 | 0];
     HEAP8[$1 + 11 | 0] = HEAPU8[$2 + 1048587 | 0];
     $2 = $2 + 4 | 0;
     if (($3 | 0) != ($2 | 0)) {
      continue
     }
     break;
    };
    $1 = HEAP32[$6 >> 2];
    $2 = HEAP32[$5 >> 2];
   } else {
    $2 = 0
   }
   if (($1 | 0) <= 0) {
    break block
   }
   $2 = Math_imul($2, 20) + 1048584 | 0;
   $0 = Math_imul($0, 3040008) + 7640584 | 0;
   $4 = 0;
   while (1) {
    $1 = 0;
    $3 = 0;
    while (1) {
     $7 = HEAP8[$2 | 0];
     $1 = ($7 & 127) << $3 | $1;
     $2 = $2 + 1 | 0;
     $3 = $3 + 7 | 0;
     if (($7 | 0) < 0) {
      continue
     }
     break;
    };
    $8 = (0 - ($1 & 1) ^ $1 >> 1) + $8 | 0;
    HEAP32[$0 >> 2] = $8;
    $0 = $0 + 4 | 0;
    $4 = $4 + 1 | 0;
    if (($4 | 0) < (Math_imul(HEAP32[$6 >> 2], 3) | 0)) {
     continue
    }
    break;
   };
   $2 = HEAP32[$5 >> 2];
  }
  return $2 | 0;
 }
 
 function texture($0) {
  $0 = $0 | 0;
  var $1 = 0, $2 = 0, $3 = 0, $4 = 0, $5 = 0, $6 = 0, $7 = 0, $8 = 0, $9 = 0, $10 = 0, $11 = 0, $12 = 0, $13 = 0, $14 = 0, $15 = 0, $16 = 0, $17 = 0, $18 = 0;
  $2 = Math_imul($0, 108);
  $4 = ($0 | 0) == 1;
  $1 = $0 ? ($4 ? 1420 : 904) : 720;
  HEAP32[$2 + 26920596 >> 2] = $1;
  $3 = $0 ? ($4 ? 600 : 640) : 1280;
  HEAP32[$2 + 26920592 >> 2] = $3;
  HEAP32[$2 + 26920692 >> 2] = $1 >>> 8;
  HEAP32[$2 + 26920688 >> 2] = $3 >>> 8;
  $5 = $1 >>> 7 | 0;
  HEAP32[$2 + 26920680 >> 2] = $5;
  $6 = $3 >>> 7 | 0;
  HEAP32[$2 + 26920676 >> 2] = $6;
  $7 = $1 >>> 6 | 0;
  HEAP32[$2 + 26920668 >> 2] = $7;
  $8 = $3 >>> 6 | 0;
  HEAP32[$2 + 26920664 >> 2] = $8;
  $9 = $1 >>> 5 | 0;
  HEAP32[$2 + 26920656 >> 2] = $9;
  $10 = $3 >>> 5 | 0;
  HEAP32[$2 + 26920652 >> 2] = $10;
  $11 = $1 >>> 4 | 0;
  HEAP32[$2 + 26920644 >> 2] = $11;
  $12 = $3 >>> 4 | 0;
  HEAP32[$2 + 26920640 >> 2] = $12;
  $13 = $1 >>> 3 | 0;
  HEAP32[$2 + 26920632 >> 2] = $13;
  $14 = $3 >>> 3 | 0;
  HEAP32[$2 + 26920628 >> 2] = $14;
  $15 = $1 >>> 2 | 0;
  HEAP32[$2 + 26920620 >> 2] = $15;
  $16 = $3 >>> 2 | 0;
  HEAP32[$2 + 26920616 >> 2] = $16;
  $17 = $1 >>> 1 | 0;
  HEAP32[$2 + 26920608 >> 2] = $17;
  $18 = $3 >>> 1 | 0;
  HEAP32[$2 + 26920604 >> 2] = $18;
  $0 = (($0 ? ($4 ? 14e5 : 26e5) : 0) << 2) + 12120592 | 0;
  HEAP32[$2 + 26920600 >> 2] = $0;
  $1 = $0 + (Math_imul($1, $3) << 2) | 0;
  HEAP32[$2 + 26920612 >> 2] = $1;
  $1 = $1 + (Math_imul($17, $18) << 2) | 0;
  HEAP32[$2 + 26920624 >> 2] = $1;
  $1 = $1 + (Math_imul($15, $16) << 2) | 0;
  HEAP32[$2 + 26920636 >> 2] = $1;
  $1 = $1 + (Math_imul($13, $14) << 2) | 0;
  HEAP32[$2 + 26920648 >> 2] = $1;
  $1 = $1 + (Math_imul($11, $12) << 2) | 0;
  HEAP32[$2 + 26920660 >> 2] = $1;
  $1 = $1 + (Math_imul($9, $10) << 2) | 0;
  HEAP32[$2 + 26920672 >> 2] = $1;
  $1 = $1 + (Math_imul($7, $8) << 2) | 0;
  HEAP32[$2 + 26920684 >> 2] = $1;
  HEAP32[$2 + 26920696 >> 2] = $1 + (Math_imul($5, $6) << 2);
  return $0 | 0;
 }
 
 function mips($0) {
  $0 = $0 | 0;
  var $1 = 0, $2 = Math_fround(0), $3 = 0, $4 = 0, $5 = 0, $6 = 0, $7 = 0, $8 = 0, $9 = 0, $10 = 0, $11 = 0, $12 = 0, $13 = 0, $14 = 0, $15 = 0, $16 = 0, $17 = 0, $18 = 0, $19 = 0, $20 = 0, $21 = 0;
  $16 = Math_imul($0, 108);
  $8 = 1;
  while (1) {
   $3 = Math_imul($8, 12);
   $1 = $3 + $16 | 0;
   $17 = $1 + 26920596 | 0;
   $0 = HEAP32[$17 >> 2];
   if (($0 | 0) > 0) {
    $19 = $1 + 26920580 | 0;
    $4 = $3;
    $3 = $16 + 26920592 | 0;
    $20 = ($4 + $3 | 0) + 8 | 0;
    $21 = ($3 + Math_imul($8, 12) | 0) - 4 | 0;
    $18 = $1 + 26920592 | 0;
    $1 = HEAP32[$18 >> 2];
    $3 = 4;
    $10 = 0;
    $11 = 0;
    $12 = 0;
    while (1) {
     if (($1 | 0) > 0) {
      $13 = HEAP32[$20 >> 2];
      $0 = HEAP32[$21 >> 2];
      $14 = 0;
      while (1) {
       $5 = HEAP32[$19 >> 2];
       $6 = Math_imul($5, $10) + $0 | 0;
       $15 = HEAP32[$6 + 4 >> 2];
       $6 = HEAP32[$6 >> 2];
       $7 = Math_imul($3, $5) + $0 | 0;
       $5 = HEAP32[$7 >> 2];
       $7 = HEAP32[$7 + 4 >> 2];
       $2 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(($15 >>> 8 & 255) >>> 0) + Math_fround(($6 >>> 8 & 255) >>> 0)) + Math_fround(($5 >>> 8 & 255) >>> 0)) + Math_fround(($7 >>> 8 & 255) >>> 0)) * Math_fround(.25)), Math_fround(0.0))), Math_fround(255.0)));
       block3 : {
        if ($2 < Math_fround(4294967296.0) & $2 >= Math_fround(0.0)) {
         $4 = ~~$2 >>> 0;
         break block3;
        }
        $4 = 0;
       }
       $4 = $4 << 8;
       $2 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(($15 & 255) >>> 0) + Math_fround(($6 & 255) >>> 0)) + Math_fround(($5 & 255) >>> 0)) + Math_fround(($7 & 255) >>> 0)) * Math_fround(.25)), Math_fround(0.0))), Math_fround(255.0)));
       block5 : {
        if ($2 < Math_fround(4294967296.0) & $2 >= Math_fround(0.0)) {
         $9 = ~~$2 >>> 0;
         break block5;
        }
        $9 = 0;
       }
       $4 = $9 | $4;
       $9 = Math_imul($1, $11) + $13 | 0;
       $2 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(($15 >>> 16 & 255) >>> 0) + Math_fround(($6 >>> 16 & 255) >>> 0)) + Math_fround(($5 >>> 16 & 255) >>> 0)) + Math_fround(($7 >>> 16 & 255) >>> 0)) * Math_fround(.25)), Math_fround(0.0))), Math_fround(255.0)));
       block7 : {
        if ($2 < Math_fround(4294967296.0) & $2 >= Math_fround(0.0)) {
         $1 = ~~$2 >>> 0;
         break block7;
        }
        $1 = 0;
       }
       HEAP32[$9 >> 2] = $4 | $1 << 16 | -16777216;
       $0 = $0 + 8 | 0;
       $13 = $13 + 4 | 0;
       $1 = HEAP32[$18 >> 2];
       $14 = $14 + 1 | 0;
       if (($1 | 0) > ($14 | 0)) {
        continue
       }
       break;
      };
      $0 = HEAP32[$17 >> 2];
     }
     $10 = $10 + 8 | 0;
     $3 = $3 + 8 | 0;
     $11 = $11 + 4 | 0;
     $12 = $12 + 1 | 0;
     if (($12 | 0) < ($0 | 0)) {
      continue
     }
     break;
    };
   }
   $8 = $8 + 1 | 0;
   if (($8 | 0) != 9) {
    continue
   }
   break;
  };
 }
 
 function triangle_28Proj_20const__2c_20Proj_20const__2c_20Proj_20const__2c_20int_29($0, $1, $2, $3) {
  var $4 = 0, $5 = Math_fround(0), $6 = 0, $7 = 0, $8 = Math_fround(0), $9 = Math_fround(0), $10 = Math_fround(0), $11 = Math_fround(0), $12 = Math_fround(0), $13 = Math_fround(0), $14 = 0, $15 = Math_fround(0), $16 = Math_fround(0), $17 = Math_fround(0), $18 = 0, $19 = Math_fround(0), $20 = Math_fround(0), $21 = Math_fround(0), $22 = Math_fround(0), $23 = Math_fround(0), $24 = 0, $25 = Math_fround(0), $26 = Math_fround(0), $27 = Math_fround(0), $28 = 0, $29 = Math_fround(0), $30 = Math_fround(0), $31 = 0, $32 = 0, $33 = Math_fround(0), $34 = Math_fround(0), $35 = 0, $36 = Math_fround(0), $37 = Math_fround(0), $38 = 0, $39 = Math_fround(0), $40 = 0, $41 = 0, $42 = 0, $43 = 0, $44 = Math_fround(0), $45 = 0, $46 = Math_fround(0), $47 = 0, $48 = 0, $49 = 0, $50 = Math_fround(0), $51 = Math_fround(0), $52 = 0, $53 = 0, $54 = 0, $55 = Math_fround(0), $56 = Math_fround(0), $57 = Math_fround(0), $58 = Math_fround(0), $59 = Math_fround(0), $60 = Math_fround(0), $61 = Math_fround(0), $62 = Math_fround(0), $63 = Math_fround(0), $64 = Math_fround(0), $65 = Math_fround(0), $66 = Math_fround(0), $67 = Math_fround(0), $68 = Math_fround(0), $69 = Math_fround(0), $70 = Math_fround(0), $71 = Math_fround(0), $72 = 0, $73 = Math_fround(0), $74 = Math_fround(0), $75 = Math_fround(0), $76 = 0, $77 = 0, $78 = 0, $79 = 0, $80 = 0, $81 = 0, $82 = 0, $83 = 0, $84 = 0, $85 = 0, $86 = 0, $87 = 0, $88 = 0;
  block : {
   if (HEAP32[$2 + 32 >> 2] & (HEAP32[$1 + 32 >> 2] & HEAP32[$0 + 32 >> 2])) {
    break block
   }
   $12 = HEAPF32[$2 + 4 >> 2];
   $5 = HEAPF32[$0 + 4 >> 2];
   $8 = Math_fround($12 - $5);
   $16 = HEAPF32[$1 >> 2];
   $10 = HEAPF32[$0 >> 2];
   $13 = Math_fround($16 - $10);
   $20 = HEAPF32[$1 + 4 >> 2];
   $9 = Math_fround($20 - $5);
   $25 = HEAPF32[$2 >> 2];
   $15 = Math_fround($25 - $10);
   $26 = Math_fround(Math_fround($8 * $13) - Math_fround($9 * $15));
   if (Math_fround(Math_abs($26)) < Math_fround(.013000000268220901)) {
    break block
   }
   $30 = Math_fround(Math_max(Math_fround(Math_fround(Math_min($10, Math_fround(Math_min($16, $25)))) + Math_fround(.5)), Math_fround(0.0)));
   block2 : {
    if (Math_fround(Math_abs($30)) < Math_fround(2147483648.0)) {
     $38 = ~~$30;
     break block2;
    }
    $38 = -2147483648;
   }
   $47 = HEAP32[6730229];
   $10 = Math_fround(Math_min(Math_fround($47 | 0), Math_fround(Math_fround(Math_max($10, Math_fround(Math_max($16, $25)))) + Math_fround(.5))));
   block4 : {
    if (Math_fround(Math_abs($10)) < Math_fround(2147483648.0)) {
     $4 = ~~$10;
     break block4;
    }
    $4 = -2147483648;
   }
   $48 = $4;
   $10 = Math_fround(Math_min(Math_fround(HEAP32[6730230]), Math_fround(Math_fround(Math_max($5, Math_fround(Math_max($12, $20)))) + Math_fround(.5))));
   block6 : {
    if (Math_fround(Math_abs($10)) < Math_fround(2147483648.0)) {
     $4 = ~~$10;
     break block6;
    }
    $4 = -2147483648;
   }
   $49 = $4;
   $24 = ($38 | 0) >= ($48 | 0);
   $5 = Math_fround(Math_max(Math_fround(Math_fround(Math_min($5, Math_fround(Math_min($12, $20)))) + Math_fround(.5)), Math_fround(0.0)));
   block8 : {
    if (Math_fround(Math_abs($5)) < Math_fround(2147483648.0)) {
     $32 = ~~$5;
     break block8;
    }
    $32 = -2147483648;
   }
   if ($24) {
    break block
   }
   if (($32 | 0) >= ($49 | 0)) {
    break block
   }
   $24 = $3 - 12 | 0;
   if ($24 >>> 0 <= 2) {
    $4 = Math_imul($24, 108);
    $24 = $4 + 26920592 | 0;
    $5 = HEAPF32[$2 + 8 >> 2];
    $10 = HEAPF32[$0 + 8 >> 2];
    $12 = Math_fround(HEAPF32[$0 + 28 >> 2] / $10);
    $16 = HEAPF32[$1 + 8 >> 2];
    $10 = Math_fround(HEAPF32[$0 + 24 >> 2] / $10);
    $5 = Math_fround(Math_abs(Math_fround(Math_fround(Math_fround(Math_fround(HEAP32[$4 + 26920596 >> 2]) * Math_fround(HEAP32[$24 >> 2])) * Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$2 + 28 >> 2] / $5) - $12) * Math_fround(Math_fround(HEAPF32[$1 + 24 >> 2] / $16) - $10)) + Math_fround(Math_fround($10 - Math_fround(HEAPF32[$2 + 24 >> 2] / $5)) * Math_fround(Math_fround(HEAPF32[$1 + 28 >> 2] / $16) - $12)))) / $26)));
    $4 = 0;
    block10 : {
     if ($5 <= Math_fround(3.4000000953674316)) {
      break block10
     }
     $4 = 1;
     if (Math_fround($5 * Math_fround(.25)) <= Math_fround(3.4000000953674316)) {
      break block10
     }
     $4 = 2;
     if (Math_fround($5 * Math_fround(.0625)) <= Math_fround(3.4000000953674316)) {
      break block10
     }
     $4 = 3;
     if (Math_fround($5 * Math_fround(.015625)) <= Math_fround(3.4000000953674316)) {
      break block10
     }
     $4 = 4;
     if (Math_fround($5 * Math_fround(.00390625)) <= Math_fround(3.4000000953674316)) {
      break block10
     }
     $4 = 5;
     if (Math_fround($5 * Math_fround(.0009765625)) <= Math_fround(3.4000000953674316)) {
      break block10
     }
     $4 = 6;
     if (Math_fround($5 * Math_fround(.000244140625)) <= Math_fround(3.4000000953674316)) {
      break block10
     }
     $4 = 7;
     if (Math_fround($5 * Math_fround(.00006103515625)) <= Math_fround(3.4000000953674316)) {
      break block10
     }
     $4 = 8;
    }
    $42 = Math_imul($4, 12) + $24 | 0;
   }
   $5 = HEAPF32[$0 + 20 >> 2];
   $55 = Math_fround(HEAPF32[$2 + 20 >> 2] - $5);
   $10 = HEAPF32[$0 + 16 >> 2];
   $56 = Math_fround(HEAPF32[$2 + 16 >> 2] - $10);
   $57 = Math_fround(HEAPF32[$1 + 20 >> 2] - $5);
   $58 = Math_fround(HEAPF32[$1 + 16 >> 2] - $10);
   $30 = HEAPF32[7450252];
   $59 = Math_fround($30 * Math_fround(.14000000059604645));
   $39 = HEAPF32[7450253];
   $60 = Math_fround($39 * Math_fround(.1899999976158142));
   $61 = Math_fround($30 * Math_fround(8.0));
   $62 = Math_fround($30 * Math_fround(9.0));
   $63 = Math_fround($30 * Math_fround(10.0));
   $5 = Math_fround(Math_fround(1.0) / $26);
   $64 = Math_fround($5 * $15);
   $65 = Math_fround(Math_fround($38 | 0) + Math_fround(.5));
   $10 = HEAPF32[$0 + 12 >> 2];
   $66 = Math_fround(HEAPF32[$2 + 12 >> 2] - $10);
   $67 = Math_fround(HEAPF32[$1 + 12 >> 2] - $10);
   $68 = Math_fround($5 * $13);
   $50 = Math_fround($5 * Math_fround(-$9));
   $51 = Math_fround($5 * $8);
   $5 = HEAPF32[7450240];
   $69 = Math_fround(Math_fround($39 * $5) * Math_fround(.27000001072883606));
   $70 = Math_fround(Math_fround(.28999999165534973) - Math_fround($30 * Math_fround(.28999999165534973)));
   $71 = Math_fround(Math_fround($5 * Math_fround(-.699999988079071)) + Math_fround(1.0));
   $72 = HEAP32[6730232];
   $44 = HEAPF32[7450254];
   $73 = HEAPF32[7450257];
   $74 = HEAPF32[7450256];
   $75 = HEAPF32[7450255];
   $76 = HEAP32[6730231];
   $77 = $3 - 4 | 0;
   $52 = ($3 | 0) == 18;
   $78 = $3 - 2 | 0;
   $79 = ($3 | 0) != 12;
   while (1) {
    $5 = Math_fround($65 - HEAPF32[$0 >> 2]);
    $10 = Math_fround(Math_fround(Math_fround($32 | 0) + Math_fround(.5)) - HEAPF32[$0 + 4 >> 2]);
    $25 = Math_fround(Math_fround($5 * $51) - Math_fround($64 * $10));
    $26 = Math_fround(Math_fround($5 * $50) + Math_fround($68 * $10));
    $35 = Math_imul($32, -2062189835);
    $45 = Math_imul($32, $47) + $38 | 0;
    $24 = $38;
    while (1) {
     block11 : {
      if ($25 < Math_fround(-4.999999873689376e-05)) {
       break block11
      }
      if ($26 < Math_fround(-4.999999873689376e-05)) {
       break block11
      }
      if (Math_fround($26 + $25) > Math_fround(1.0000499486923218)) {
       break block11
      }
      $5 = HEAPF32[$0 + 8 >> 2];
      $46 = Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$1 + 8 >> 2] - $5) * $25) + $5) + Math_fround(Math_fround(HEAPF32[$2 + 8 >> 2] - $5) * $26));
      $53 = $45 << 2;
      $54 = $53 + $76 | 0;
      if ($46 <= HEAPF32[$54 >> 2]) {
       break block11
      }
      $5 = HEAPF32[$0 + 28 >> 2];
      $12 = Math_fround(Math_fround(1.0) / $46);
      $5 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$1 + 28 >> 2] - $5) * $25) + $5) + Math_fround(Math_fround(HEAPF32[$2 + 28 >> 2] - $5) * $26)) * $12);
      $10 = HEAPF32[$0 + 24 >> 2];
      $10 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$1 + 24 >> 2] - $10) * $25) + $10) + Math_fround(Math_fround(HEAPF32[$2 + 24 >> 2] - $10) * $26)) * $12);
      block38 : {
       block13 : {
        switch ($77 | 0) {
        case 0:
        case 14:
         $36 = Math_fround(Math_fround($10 * Math_fround(3.069999933242798)) + Math_fround(.8149999380111694));
         $12 = $52 ? $36 : Math_fround($10 * Math_fround(6.0));
         $15 = Math_fround($12 * Math_fround(1.75));
         block16 : {
          if (Math_fround(Math_abs($15)) < Math_fround(2147483648.0)) {
           $4 = ~~$15;
           break block16;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211) - 270828537 | 0;
         $37 = Math_fround(Math_fround($5 * Math_fround(1.815000057220459)) + Math_fround(7.55049991607666));
         $13 = $52 ? $37 : Math_fround($5 * Math_fround(10.0));
         $11 = Math_fround($13 * Math_fround(1.75));
         block18 : {
          if (Math_fround(Math_abs($11)) < Math_fround(2147483648.0)) {
           $7 = ~~$11;
           break block18;
          }
          $7 = -2147483648;
         }
         $6 = $4 ^ Math_imul($7, -2062189835) + 125172657;
         $8 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $14 = $8 < Math_fround(.12999999523162842);
         $17 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($13 * Math_fround(120.0)) + Math_fround(-.5)), Math_fround(0.0))), Math_fround(1198.989990234375)));
         block20 : {
          if (Math_fround(Math_abs($17)) < Math_fround(2147483648.0)) {
           $6 = ~~$17;
           break block20;
          }
          $6 = -2147483648;
         }
         $4 = Math_imul($6, 720);
         $21 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($12 * Math_fround(120.0)) + Math_fround(-.5)), Math_fround(0.0))), Math_fround(718.989990234375)));
         block22 : {
          if (Math_fround(Math_abs($21)) < Math_fround(2147483648.0)) {
           $18 = ~~$21;
           break block22;
          }
          $18 = -2147483648;
         }
         $4 = Math_imul($4 + $18 | 0, 3);
         $31 = HEAPU8[$4 + 3450741 | 0];
         $40 = HEAPU8[$4 + 3450740 | 0];
         $43 = HEAPU8[$4 + 3450739 | 0];
         $80 = HEAPU8[$4 + 3450738 | 0];
         $81 = HEAPU8[$4 + 3450737 | 0];
         $82 = HEAPU8[$4 + 3450736 | 0];
         $83 = HEAPU8[$4 + 3448581 | 0];
         $84 = HEAPU8[$4 + 3448580 | 0];
         $85 = HEAPU8[$4 + 3448579 | 0];
         $86 = HEAPU8[$4 + 3448578 | 0];
         $87 = HEAPU8[$4 + 3448577 | 0];
         $88 = HEAPU8[$4 + 3448576 | 0];
         block24 : {
          if ($14) {
           $20 = Math_fround(92.0);
           $9 = Math_fround(58.0);
           $16 = Math_fround(132.0);
           break block24;
          }
          if ($8 < Math_fround(.27000001072883606)) {
           $20 = Math_fround(116.0);
           $9 = Math_fround(84.0);
           $16 = Math_fround(154.0);
           break block24;
          }
          if ($8 < Math_fround(.3449999988079071)) {
           $20 = Math_fround(91.0);
           $9 = Math_fround(72.0);
           $16 = Math_fround(111.0);
           break block24;
          }
          if ($8 < Math_fround(.5199999809265137)) {
           $20 = Math_fround(137.0);
           $9 = Math_fround(134.0);
           $16 = Math_fround(140.0);
           break block24;
          }
          if ($8 < Math_fround(.7400000095367432)) {
           $20 = Math_fround(152.0);
           $9 = Math_fround(154.0);
           $16 = Math_fround(147.0);
           break block24;
          }
          $20 = Math_fround(143.0);
          $9 = Math_fround(142.0);
          $16 = Math_fround(145.0);
         }
         $4 = Math_imul($24, 1663821211) ^ $35;
         $33 = Math_fround(Math_imul($4 >>> 14 ^ $4, -1105070885) >>> 8 >>> 0);
         $23 = Math_fround($12 * Math_fround(42.0));
         $19 = Math_fround(Math_floor($23));
         block30 : {
          if (Math_fround(Math_abs($19)) < Math_fround(2147483648.0)) {
           $4 = ~~$19;
           break block30;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $33 = Math_fround($33 * Math_fround(5.9604644775390625e-08));
         $27 = Math_fround($13 * Math_fround(41.0));
         $22 = Math_fround(Math_floor($27));
         block32 : {
          if (Math_fround(Math_abs($22)) < Math_fround(2147483648.0)) {
           $7 = ~~$22;
           break block32;
          }
          $7 = -2147483648;
         }
         $14 = Math_imul($7, -2062189835);
         $41 = $14 - 2062189835 | 0;
         $28 = $4 + 1663821211 | 0;
         $7 = $41 ^ $28;
         $28 = $14 ^ $28;
         $14 = $4 ^ $14;
         $29 = Math_fround(Math_fround(Math_imul($14 >>> 14 ^ $14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $23 = Math_fround($23 - $19);
         $19 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($28 >>> 14 ^ $28, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $29) * $23) + $29);
         $4 = $4 ^ $41;
         $29 = Math_fround(Math_fround(Math_imul($4 >>> 14 ^ $4, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $23 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 ^ $7 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $29) * $23) + $29) - $19) * Math_fround($27 - $22)) + $19);
         $22 = Math_fround($33 + Math_fround(-.5));
         $33 = Math_fround($23 * Math_fround(.10999999940395355));
         $27 = Math_fround($12 * Math_fround(114.0));
         $19 = Math_fround(Math_floor($27));
         block34 : {
          if (Math_fround(Math_abs($19)) < Math_fround(2147483648.0)) {
           $4 = ~~$19;
           break block34;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $29 = Math_fround($13 * Math_fround(115.0));
         $23 = Math_fround(Math_floor($29));
         block36 : {
          if (Math_fround(Math_abs($23)) < Math_fround(2147483648.0)) {
           $7 = ~~$23;
           break block36;
          }
          $7 = -2147483648;
         }
         $14 = Math_imul($7, -2062189835);
         $41 = $14 - 2062189835 | 0;
         $28 = $4 + 1663821211 | 0;
         $7 = $41 ^ $28;
         $28 = $14 ^ $28;
         $14 = $4 ^ $14;
         $34 = Math_fround(Math_fround(Math_imul($14 >>> 14 ^ $14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $27 = Math_fround($27 - $19);
         $19 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($28 >>> 14 ^ $28, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $34) * $27) + $34);
         $11 = Math_fround(Math_abs(Math_fround(Math_fround($11 + Math_fround(-.5)) - Math_fround(Math_floor($11)))));
         $34 = Math_fround(Math_fround(Math_fround($22 * Math_fround(.1120000034570694)) + Math_fround(.8725000023841858)) + Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_max($11, Math_fround(Math_abs(Math_fround(Math_fround($15 + Math_fround(-.5)) - Math_fround(Math_floor($15))))))) * Math_fround(125.0)) + Math_fround(-61.5)), Math_fround(1.0))), Math_fround(0.0))) * Math_fround(-.05299999937415123)));
         $4 = $4 ^ $41;
         $15 = Math_fround(Math_fround(Math_imul($4 >>> 14 ^ $4, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $8 = Math_fround(($8 > Math_fround(.5) ? $12 : $13) * Math_fround(140.0));
         $8 = Math_fround(Math_fround(Math_fround($34 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 ^ $7 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $15) * $27) + $15) - $19) * Math_fround($29 - $23)) + $19) * Math_fround(.14499999582767487))) + $33) + Math_fround(Math_fround($8 - Math_fround(Math_floor($8))) * Math_fround(.03200000151991844)));
         if (($3 | 0) == 18) {
          $16 = Math_fround($37 * Math_fround(4.099999904632568));
          $16 = Math_fround(Math_fround($16 - Math_fround(Math_floor($16))) + Math_fround(-.5));
          $19 = Math_fround($16 * $16);
          $16 = Math_fround($36 * Math_fround(4.099999904632568));
          $16 = Math_fround(Math_fround($16 - Math_fround(Math_floor($16))) + Math_fround(-.5));
          $4 = Math_fround($19 + Math_fround($16 * $16)) < Math_fround(.057999998331069946);
          $5 = Math_fround(Math_min(Math_fround(Math_fround(Math_min(Math_fround(Math_fround(1.0) - $5), $5)) * Math_fround(.5899999737739563)), Math_fround(Math_min(Math_fround(Math_fround(1.0) - $10), $10))));
          $10 = Math_fround($5 * Math_fround(56.0));
          $14 = Math_fround(Math_abs(Math_fround(Math_fround($10 + Math_fround(-.5)) - Math_fround(Math_floor($10))))) < Math_fround(.16500000655651093) & $5 < Math_fround(.0560000017285347);
          $16 = $14 ? Math_fround(86.0) : $4 ? Math_fround(118.0) : Math_fround(180.0);
          $9 = $14 ? Math_fround(160.0) : $4 ? Math_fround(184.0) : Math_fround(227.0);
          $8 = Math_fround($8 + Math_fround($22 * Math_fround(.07999999821186066)));
          $20 = $14 ? Math_fround(122.0) : $4 ? Math_fround(150.0) : Math_fround(211.0);
         }
         $19 = $8;
         $10 = Math_fround(Math_fround($82 >>> 0) * Math_fround(.003921568859368563));
         $8 = Math_fround(Math_fround($88 >>> 0) * Math_fround(.003921568859368563));
         $5 = Math_fround($21 - Math_fround($18 | 0));
         $15 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($85 >>> 0) * Math_fround(.003921568859368563)) - $8) * $5) + $8);
         $8 = Math_fround($17 - Math_fround($6 | 0));
         $10 = Math_fround(Math_fround(Math_fround(Math_fround($10 - $15) + Math_fround(Math_fround(Math_fround(Math_fround($43 >>> 0) * Math_fround(.003921568859368563)) - $10) * $5)) * $8) + $15);
         $15 = Math_fround(Math_fround($80 >>> 0) * Math_fround(.003921568859368563));
         $17 = Math_fround(Math_fround($86 >>> 0) * Math_fround(.003921568859368563));
         $17 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($83 >>> 0) * Math_fround(.003921568859368563)) - $17) * $5) + $17);
         $17 = Math_fround(Math_fround(Math_fround(Math_fround($15 - $17) + Math_fround(Math_fround(Math_fround(Math_fround($31 >>> 0) * Math_fround(.003921568859368563)) - $15) * $5)) * $8) + $17);
         $15 = Math_fround($19 * Math_fround(Math_fround(Math_fround($10 * Math_fround(.46000000834465027)) + Math_fround(.3199999928474426)) + Math_fround($17 * Math_fround(.22499999403953552))));
         $19 = Math_fround($15 * $16);
         $16 = Math_fround(Math_fround($81 >>> 0) * Math_fround(.003921568859368563));
         $21 = Math_fround(Math_fround($87 >>> 0) * Math_fround(.003921568859368563));
         $21 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($84 >>> 0) * Math_fround(.003921568859368563)) - $21) * $5) + $21);
         $5 = Math_fround(Math_fround(Math_fround(Math_fround($16 - $21) + Math_fround(Math_fround(Math_fround(Math_fround($40 >>> 0) * Math_fround(.003921568859368563)) - $16) * $5)) * $8) + $21);
         $16 = Math_fround($13 + Math_fround($12 * Math_fround(.38999998569488525)));
         $8 = Math_fround($16 * Math_fround(6.800000190734863));
         $22 = Math_fround(Math_fround(Math_fround(Math_fround($60 * $5) * Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround($12 * Math_fround(-.23000000417232513)) + Math_fround(1.0)), Math_fround(1.0))), Math_fround(0.0)))) * Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_abs(Math_fround(Math_fround($8 + Math_fround(-.5)) - Math_fround(Math_floor($8))))) * Math_fround(5.0)) + Math_fround(-1.1999999284744263)), Math_fround(1.0))), Math_fround(0.0)))) * $71);
         $8 = Math_fround($12 + Math_fround(-4.0));
         $21 = Math_fround($13 * $13);
         $8 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_fround(Math_fround($8 * $8) * Math_fround(.38499999046325684)) + Math_fround($21 * Math_fround(.23499999940395355))) + Math_fround(1.0)));
         $8 = Math_fround(Math_fround($22 + Math_fround(Math_fround($8 * $8) * $70)) + Math_fround(Math_fround(Math_fround(Math_fround($5 * Math_fround(.37700000405311584)) + Math_fround(.05700000002980232)) * Math_fround(Math_fround($10 * Math_fround(.5299999713897705)) + Math_fround(.4699999988079071))) * $44));
         $13 = Math_fround(Math_fround($10 * Math_fround(.8100000023841858)) + Math_fround(.1899999976158142));
         $16 = Math_fround($16 * Math_fround(.8025681972503662));
         $12 = Math_fround($69 * Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround($12 * Math_fround(-.5600000023841858)) + Math_fround(2.491999864578247)), Math_fround(1.0))), Math_fround(0.0))) * Math_fround(.3199999928474426)) * Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_abs(Math_fround(Math_fround($16 + Math_fround(-.5)) - Math_fround(Math_floor($16))))) * Math_fround(-18.0)) + Math_fround(8.532000541687012)), Math_fround(1.0))), Math_fround(0.0)))) * $5) + Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(1.5) - $11), Math_fround(1.0))), Math_fround(0.0))) * Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround($12 * Math_fround(-1.3200000524520874)) + Math_fround(1.6500000953674316)), Math_fround(1.0))), Math_fround(0.0))))));
         $5 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround($21 * Math_fround(3.0)) + Math_fround(1.0)));
         $5 = Math_fround(Math_fround($12 + Math_fround(Math_fround($5 * $5) * $59)) + Math_fround(Math_fround(Math_fround(Math_fround($17 * Math_fround(.36000001430511475)) + Math_fround(.03700000047683716)) * Math_fround(Math_fround($10 * Math_fround(.47999998927116394)) + Math_fround(.5199999809265137))) * $30));
         $12 = Math_fround($19 * Math_fround(Math_fround(Math_fround($8 * Math_fround(1.1100000143051147)) + Math_fround($73 * $13)) + Math_fround($5 * Math_fround(.9100000262260437))));
         $16 = Math_fround(Math_fround($15 * $20) * Math_fround(Math_fround(Math_fround($8 * Math_fround(.9700000286102295)) + Math_fround($74 * $13)) + Math_fround($5 * Math_fround(1.0169999599456787))));
         $20 = Math_fround(Math_fround($15 * $9) * Math_fround(Math_fround(Math_fround($8 * Math_fround(.8700000047683716)) + Math_fround($75 * $13)) + Math_fround($5 * Math_fround(1.0850000381469727))));
         break block38;
        case 6:
         $33 = Math_fround($5 + Math_fround(-.3479999899864197));
         $12 = Math_fround(Math_max(Math_fround(Math_min(Math_fround($5 * Math_fround(1.2000000476837158)), Math_fround(1.0))), Math_fround(0.0)));
         $15 = Math_fround(Math_fround($12 * Math_fround(97.0)) + Math_fround(65.0));
         $16 = Math_fround(Math_fround($12 * Math_fround(87.0)) + Math_fround(31.0));
         $20 = Math_fround(Math_fround($12 * Math_fround(72.0)) + Math_fround(14.0));
         $13 = Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround($5 * Math_fround(1.5399999618530273)) + Math_fround(.3400000035762787)), Math_fround(1.0))), Math_fround(0.0)));
         $12 = Math_fround(Math_fround($13 * Math_fround(16.0)) + Math_fround(221.0));
         $8 = Math_fround(Math_fround($13 * Math_fround(76.0)) + Math_fround(175.0));
         $13 = Math_fround(Math_fround($13 * Math_fround(136.0)) + Math_fround(119.0));
         $4 = 0;
         $6 = -2062189835;
         $18 = -727765473;
         $14 = 0;
         while (1) {
          $11 = Math_fround($14 | 0);
          $9 = Math_fround(Math_fround((($4 | 0) == 50 ? Math_fround(17.799999237060547) : ($4 | 0) == 25 ? Math_fround(24.5) : Math_fround(31.299999237060547)) * $10) + Math_fround($11 * Math_fround(12.40999984741211)));
          $21 = Math_fround($9 - Math_fround(Math_floor($9)));
          $17 = Math_fround($21 * Math_fround(5.0));
          $19 = Math_fround(Math_fround($17 - Math_fround(Math_floor($17))) + Math_fround(-.5));
          $22 = Math_fround(Math_fround($19 * $19) * Math_fround(10.5));
          $19 = Math_fround($33 + Math_fround($11 * Math_fround(-.125)));
          if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
           $31 = ~~$9
          } else {
           $31 = -2147483648
          }
          $40 = Math_imul($31, 1663821211);
          $7 = $40 + 619357052 ^ $18;
          $19 = Math_fround($19 + Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(-1.400709148668966e-08)));
          $9 = Math_fround($19 * Math_fround(29.5));
          $23 = Math_fround(Math_fround($9 - Math_fround(Math_floor($9))) + Math_fround(-.5));
          $22 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_fround(Math_fround($23 * $23) * Math_fround(15.5)) + $22) + Math_fround(1.0)));
          $27 = Math_fround($22 * $22);
          $22 = Math_fround($27 * Math_fround(.949999988079071));
          if (Math_fround(Math_abs($17)) < Math_fround(2147483648.0)) {
           $7 = ~~$17
          } else {
           $7 = -2147483648
          }
          $17 = Math_fround($22 + Math_fround(.061000000685453415));
          $31 = Math_imul(Math_imul($31, 13) + $7 | 0, 1663821211);
          if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
           $7 = ~~$9
          } else {
           $7 = -2147483648
          }
          $43 = $40 - 1934649748 ^ $6;
          $9 = Math_fround(Math_imul($43 >>> 14 ^ $43, -1105070885) >>> 8 >>> 0);
          $29 = $21 > Math_fround(.6700000166893005) ? Math_fround(.8199999928474426) : Math_fround(1.0);
          $22 = Math_fround(Math_fround($9 * Math_fround(2.0265579436795633e-08)) + $29);
          $34 = Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(1.5170000791549683) - Math_fround(Math_fround(Math_abs($19)) * Math_fround(37.0))), Math_fround(1.0))), Math_fround(0.0)));
          $23 = Math_fround($34 * $9);
          $7 = $31 ^ Math_imul($4 + $7 | 0, -2062189835);
          $36 = Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(1.7881393432617188e-07)) + Math_fround(-2.0399999618530273)), Math_fround(1.0))), Math_fround(0.0))) * $17);
          $7 = $40 ^ -868076453;
          $37 = Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0);
          $17 = Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround($19 * Math_fround(43.0)) + Math_fround(.5)), Math_fround(1.0))), Math_fround(0.0))) * Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(.4300000071525574) - Math_fround(Math_abs(Math_fround($21 + Math_fround(-.5))))) + Math_fround($9 * Math_fround(3.993511299427155e-09))) * Math_fround(7.0)) + Math_fround(.5)), Math_fround(1.0))), Math_fround(0.0))));
          $15 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($22 * Math_fround(Math_fround($11 * Math_fround(-15.0)) + Math_fround(87.0))) - $15) + Math_fround($23 * Math_fround(7.078051567077637e-07))) + Math_fround($36 * Math_fround(Math_fround($37 * Math_fround(7.987022399902344e-06)) + Math_fround(95.0)))) * $17) + $15);
          $16 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($22 * Math_fround(Math_fround($11 * Math_fround(-13.0)) + Math_fround(59.0))) - $16) + Math_fround($23 * Math_fround(8.046627044677734e-07))) + Math_fround($36 * Math_fround(Math_fround($37 * Math_fround(-2.384185791015625e-07)) + Math_fround(177.0)))) * $17) + $16);
          $20 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($22 * Math_fround(Math_fround($11 * Math_fround(-9.0)) + Math_fround(37.0))) - $20) + Math_fround($23 * Math_fround(9.015202522277832e-07))) + Math_fround($36 * Math_fround(Math_fround($37 * Math_fround(-8.165836334228516e-06)) + Math_fround(244.0)))) * $17) + $20);
          $11 = Math_fround(Math_fround(Math_fround(Math_fround($29 * Math_fround(.07999999821186066)) + Math_fround(.9200000166893005)) + Math_fround($34 * Math_fround(.050999999046325684))) + Math_fround($27 * Math_fround(-.08399999886751175)));
          $17 = Math_fround($17 * Math_fround(.6600000262260437));
          $12 = Math_fround(Math_fround(Math_fround(Math_fround($11 * Math_fround(Math_fround($9 * Math_fround(2.3245811462402344e-06)) + Math_fround(194.0))) - $12) * $17) + $12);
          $8 = Math_fround(Math_fround(Math_fround(Math_fround($11 * Math_fround(Math_fround($9 * Math_fround(4.112720489501953e-06)) + Math_fround(178.0))) - $8) * $17) + $8);
          $13 = Math_fround(Math_fround(Math_fround(Math_fround($11 * Math_fround(Math_fround($9 * Math_fround(5.841255187988281e-06)) + Math_fround(154.0))) - $13) * $17) + $13);
          $18 = $18 - 2062189835 | 0;
          $6 = $6 - 1891602209 | 0;
          $14 = $14 + 1 | 0;
          $4 = $4 + 25 | 0;
          if (($4 | 0) != 75) {
           continue
          }
          break;
         };
         $17 = Math_fround($5 * Math_fround(9.0));
         $9 = Math_fround(Math_floor($17));
         block46 : {
          if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
           $4 = ~~$9;
           break block46;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, -2062189835);
         $18 = $4 - 2062189835 | 0;
         $21 = Math_fround(Math_fround($10 * Math_fround(25.0)) + Math_fround(3.0));
         $11 = Math_fround(Math_floor($21));
         block48 : {
          if (Math_fround(Math_abs($11)) < Math_fround(2147483648.0)) {
           $7 = ~~$11;
           break block48;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, 1663821211);
         $7 = $6 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $4 ^ $7;
         $4 = $6 ^ $4;
         $19 = Math_fround(Math_fround(Math_imul($4 >>> 14 ^ $4, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $21 = Math_fround($21 - $11);
         $11 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $19) * $21) + $19);
         $6 = $6 ^ $18;
         $19 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $21 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $19) * $21) + $19) - $11) * Math_fround($17 - $9)) + $11) * Math_fround(-.15000000596046448));
         $17 = Math_fround($10 * Math_fround(82.0));
         $9 = Math_fround(Math_floor($17));
         block50 : {
          if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
           $4 = ~~$9;
           break block50;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $19 = Math_fround($5 * Math_fround(44.0));
         $11 = Math_fround(Math_floor($19));
         block52 : {
          if (Math_fround(Math_abs($11)) < Math_fround(2147483648.0)) {
           $7 = ~~$11;
           break block52;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $22 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $17 = Math_fround($17 - $9);
         $9 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $22) * $17) + $22);
         $6 = $4 ^ $18;
         $22 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $11 = Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_fround($5 + Math_fround(-.7039999961853027)) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $22) * $17) + $22) - $9) * Math_fround($19 - $11)) + $9) * Math_fround(-.052000001072883606))) + $21) * Math_fround(12.0)), Math_fround(1.0))), Math_fround(0.0)));
         $17 = Math_fround($10 * Math_fround(34.0));
         $9 = Math_fround(Math_floor($17));
         block54 : {
          if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
           $4 = ~~$9;
           break block54;
          }
          $4 = -2147483648;
         }
         $10 = Math_fround($11 * Math_fround(.7900000214576721));
         $4 = Math_imul($4, 1663821211);
         $21 = Math_fround($5 * Math_fround(17.0));
         $11 = Math_fround(Math_floor($21));
         block56 : {
          if (Math_fround(Math_abs($11)) < Math_fround(2147483648.0)) {
           $7 = ~~$11;
           break block56;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $19 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $17 = Math_fround($17 - $9);
         $9 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $19) * $17) + $19);
         $6 = $4 ^ $18;
         $19 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $9 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $19) * $17) + $19) - $9) * Math_fround($21 - $11)) + $9);
         $12 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($9 * Math_fround(74.0)) + Math_fround(118.0)) - $12) * $10) + $12);
         $5 = Math_fround($5 + Math_fround(-.550000011920929));
         $5 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_fround($5 * $5) * Math_fround(16.0)) + Math_fround(1.0)));
         $5 = Math_fround($5 * $5);
         $11 = Math_fround(Math_fround($5 * Math_fround(.3199999928474426)) + Math_fround(.18199999630451202));
         $19 = Math_fround(Math_fround(Math_fround(Math_fround(247.0) - $12) * $11) + $12);
         $12 = Math_fround(Math_fround($15 + Math_fround($5 * Math_fround(22.0))) + $61);
         $12 = Math_fround(Math_fround(Math_fround($19 - $12) * $39) + $12);
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($9 * Math_fround(69.0)) + Math_fround(156.0)) - $8) * $10) + $8);
         $16 = Math_fround(Math_fround($16 + Math_fround($5 * Math_fround(14.0))) + $62);
         $16 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(253.0) - $8) * $11) + $8) - $16) * $39) + $16);
         $10 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($9 * Math_fround(98.0)) + Math_fround(120.0)) - $13) * $10) + $13);
         $5 = Math_fround(Math_fround($20 + Math_fround($5 * Math_fround(9.0))) + $63);
         $20 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(253.0) - $10) * $11) + $10) - $5) * $39) + $5);
         break block38;
        default:
         break block13;
        };
       }
       $12 = Math_fround(Math_fround(Math_fround($26 * $55) + Math_fround($25 * $57)) + HEAPF32[$0 + 20 >> 2]);
       $16 = Math_fround(Math_fround(Math_fround($26 * $56) + Math_fround($25 * $58)) + HEAPF32[$0 + 16 >> 2]);
       $20 = Math_fround(Math_fround(Math_fround($26 * $66) + Math_fround($25 * $67)) + HEAPF32[$0 + 12 >> 2]);
       if ($42) {
        $6 = HEAP32[$42 + 4 >> 2];
        $13 = Math_fround(Math_fround(Math_max(Math_fround(Math_min($5, Math_fround(1.0))), Math_fround(0.0))) * Math_fround($6 - 1 | 0));
        $9 = Math_fround(Math_min($13, Math_fround($6 - 2 | 0)));
        block59 : {
         if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
          $4 = ~~$9;
          break block59;
         }
         $4 = -2147483648;
        }
        $6 = HEAP32[$42 >> 2];
        $4 = Math_imul($4, $6) << 2;
        $18 = $6 << 2;
        $31 = HEAP32[$42 + 8 >> 2];
        $15 = Math_fround(Math_fround(Math_max(Math_fround(Math_min($10, Math_fround(1.0))), Math_fround(0.0))) * Math_fround($6 - 1 | 0));
        $8 = Math_fround(Math_min($15, Math_fround($6 - 2 | 0)));
        block61 : {
         if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
          $7 = ~~$8;
          break block61;
         }
         $7 = -2147483648;
        }
        $6 = $4 + ($31 + ($7 << 2) | 0) | 0;
        $18 = $18 + $6 | 0;
        $4 = HEAP32[$18 >> 2];
        $11 = Math_fround(($4 & 255) >>> 0);
        $14 = HEAP32[$6 + 4 >> 2];
        $6 = HEAP32[$6 >> 2];
        $17 = Math_fround(($6 & 255) >>> 0);
        $8 = Math_fround($15 - Math_fround(Math_trunc($8)));
        $15 = Math_fround(Math_fround(Math_fround(Math_fround(($14 & 255) >>> 0) - $17) * $8) + $17);
        $18 = HEAP32[$18 + 4 >> 2];
        $13 = Math_fround($13 - Math_fround(Math_trunc($9)));
        $9 = Math_fround(Math_fround(Math_fround(Math_fround($11 - $15) + Math_fround(Math_fround(Math_fround(($18 & 255) >>> 0) - $11) * $8)) * $13) + $15);
        $15 = Math_fround(($4 >>> 16 & 255) >>> 0);
        $11 = Math_fround(($6 >>> 16 & 255) >>> 0);
        $11 = Math_fround(Math_fround(Math_fround(Math_fround(($14 >>> 16 & 255) >>> 0) - $11) * $8) + $11);
        $15 = Math_fround(Math_fround(Math_fround(Math_fround($15 - $11) + Math_fround(Math_fround(Math_fround(($18 >>> 16 & 255) >>> 0) - $15) * $8)) * $13) + $11);
        $11 = Math_fround(($4 >>> 8 & 255) >>> 0);
        $17 = Math_fround(($6 >>> 8 & 255) >>> 0);
        $17 = Math_fround(Math_fround(Math_fround(Math_fround(($14 >>> 8 & 255) >>> 0) - $17) * $8) + $17);
        $8 = Math_fround(Math_fround(Math_fround(Math_fround($11 - $17) + Math_fround(Math_fround(Math_fround(($18 >>> 8 & 255) >>> 0) - $11) * $8)) * $13) + $17);
        if (!$79) {
         $5 = Math_fround($44 * Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(.550000011920929) - $10) + Math_fround($5 * Math_fround(-.4000000059604645))), Math_fround(1.0))), Math_fround(0.0))));
         $12 = Math_fround(Math_fround(Math_fround($15 * Math_fround(1.0299999713897705)) + Math_fround(9.0)) + Math_fround($5 * Math_fround(29.0)));
         $16 = Math_fround(Math_fround(Math_fround($8 * Math_fround(1.0299999713897705)) + Math_fround(6.0)) + Math_fround($5 * Math_fround(28.0)));
         $20 = Math_fround(Math_fround(Math_fround($9 * Math_fround(1.0299999713897705)) + Math_fround(4.0)) + Math_fround($5 * Math_fround(26.0)));
         break block38;
        }
        $12 = Math_fround($12 * $15);
        $16 = Math_fround($16 * $8);
        $20 = Math_fround($20 * $9);
        break block38;
       }
       block65 : {
        switch ($78 | 0) {
        case 7:
         $9 = Math_fround($10 * Math_fround(27.0));
         $8 = Math_fround(Math_floor($9));
         block71 : {
          if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
           $4 = ~~$8;
           break block71;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $15 = Math_fround($5 * Math_fround(.4699999988079071));
         $13 = Math_fround(Math_floor($15));
         block73 : {
          if (Math_fround(Math_abs($13)) < Math_fround(2147483648.0)) {
           $7 = ~~$13;
           break block73;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $11 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $9 = Math_fround($9 - $8);
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $11) * $9) + $11);
         $19 = Math_fround(Math_fround($5 * Math_fround(.07999999821186066)) + Math_fround(.8769999742507935));
         $5 = Math_fround($10 * Math_fround(3.0));
         $5 = Math_fround(Math_abs(Math_fround(Math_fround($5 + Math_fround(-.5)) - Math_fround(Math_floor($5)))));
         $6 = Math_imul($24, 1663821211) ^ $35;
         $19 = Math_fround(Math_fround(Math_fround($19 + Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(1.0) - Math_fround($5 + $5)), Math_fround(1.0))), Math_fround(0.0))) * Math_fround(.07699999958276749))) + Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround($5 * Math_fround(45.0)) + Math_fround(-21.28499984741211)), Math_fround(1.0))), Math_fround(0.0))) * Math_fround(-.22499999403953552))) + Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(2.38418573772492e-09)));
         $6 = $4 ^ $18;
         $5 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $5 = Math_fround($19 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $5) * $9) + $5) - $8) * Math_fround($15 - $13)) + $8) * Math_fround(.041999999433755875)));
         $12 = Math_fround($12 * $5);
         $16 = Math_fround($16 * $5);
         $20 = Math_fround($20 * $5);
         break block38;
        case 1:
         $9 = Math_fround($10 * Math_fround(9.0));
         $8 = Math_fround(Math_floor($9));
         block75 : {
          if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
           $4 = ~~$8;
           break block75;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $15 = Math_fround($5 + $5);
         $13 = Math_fround(Math_floor($15));
         block77 : {
          if (Math_fround(Math_abs($13)) < Math_fround(2147483648.0)) {
           $7 = ~~$13;
           break block77;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $11 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $9 = Math_fround($9 - $8);
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $11) * $9) + $11);
         $6 = $4 ^ $18;
         $11 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $15 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $11) * $9) + $11) - $8) * Math_fround($15 - $13)) + $8) * Math_fround(.008999999612569809));
         $9 = Math_fround($10 * Math_fround(4.0));
         $8 = Math_fround(Math_floor($9));
         block79 : {
          if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
           $4 = ~~$8;
           break block79;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $11 = Math_fround($5 * Math_fround(.4699999988079071));
         $13 = Math_fround(Math_floor($11));
         block81 : {
          if (Math_fround(Math_abs($13)) < Math_fround(2147483648.0)) {
           $7 = ~~$13;
           break block81;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $17 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $9 = Math_fround($9 - $8);
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $17) * $9) + $17);
         $6 = $4 ^ $18;
         $17 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $10 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $17) * $9) + $17) - $8) * Math_fround($11 - $13)) + $8) * Math_fround(.05700000002980232)) + $10) + $15);
         $9 = Math_fround($10 * Math_fround(36.0));
         $8 = Math_fround(Math_floor($9));
         block83 : {
          if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
           $4 = ~~$8;
           break block83;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $15 = Math_fround($5 * Math_fround(1.399999976158142));
         $13 = Math_fround(Math_floor($15));
         block85 : {
          if (Math_fround(Math_abs($13)) < Math_fround(2147483648.0)) {
           $7 = ~~$13;
           break block85;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $11 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $9 = Math_fround($9 - $8);
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $11) * $9) + $11);
         $6 = $4 ^ $18;
         $11 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $13 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $11) * $9) + $11) - $8) * Math_fround($15 - $13)) + $8) + Math_fround(-.5));
         $15 = Math_fround($10 * Math_fround(118.0));
         $8 = Math_fround(Math_floor($15));
         block87 : {
          if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
           $4 = ~~$8;
           break block87;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $17 = Math_fround($13 * Math_fround(.17000000178813934));
         $11 = Math_fround($5 * Math_fround(8.0));
         $9 = Math_fround(Math_floor($11));
         block89 : {
          if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
           $7 = ~~$9;
           break block89;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $21 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $15 = Math_fround($15 - $8);
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $21) * $15) + $21);
         $6 = $4 ^ $18;
         $21 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $15 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $21) * $15) + $21) - $8) * Math_fround($11 - $9)) + $8) * Math_fround(.10999999940395355)) + Math_fround(.8894999623298645)) + $17);
         $9 = Math_fround($10 * Math_fround(6.0));
         $10 = Math_fround(Math_floor($9));
         block91 : {
          if (Math_fround(Math_abs($10)) < Math_fround(2147483648.0)) {
           $4 = ~~$10;
           break block91;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $11 = Math_fround($5 * Math_fround(.5299999713897705));
         $5 = Math_fround(Math_floor($11));
         block93 : {
          if (Math_fround(Math_abs($5)) < Math_fround(2147483648.0)) {
           $7 = ~~$5;
           break block93;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $8 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $9 = Math_fround($9 - $10);
         $10 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $8) * $9) + $8);
         $8 = Math_fround($30 * $13);
         $19 = $12;
         $6 = $4 ^ $18;
         $12 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $5 = Math_fround($15 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $12) * $9) + $12) - $10) * Math_fround($11 - $5)) + $10) * Math_fround(.08500000089406967)));
         $12 = Math_fround($8 + Math_fround($19 * $5));
         $16 = Math_fround(Math_fround($5 * $16) + Math_fround($8 * Math_fround(3.0)));
         $20 = Math_fround(Math_fround($5 * $20) + Math_fround($8 * Math_fround(7.0)));
         break block38;
        case 15:
         $9 = Math_fround($10 * Math_fround(96.0));
         $8 = Math_fround(Math_floor($9));
         block95 : {
          if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
           $4 = ~~$8;
           break block95;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $15 = Math_fround($5 * Math_fround(78.0));
         $13 = Math_fround(Math_floor($15));
         block97 : {
          if (Math_fround(Math_abs($13)) < Math_fround(2147483648.0)) {
           $7 = ~~$13;
           break block97;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $11 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $9 = Math_fround($9 - $8);
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $11) * $9) + $11);
         $19 = $12;
         $6 = $4 ^ $18;
         $12 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $12) * $9) + $12) - $8) * Math_fround($15 - $13)) + $8) * Math_fround(.02199999988079071)) + Math_fround(.9640000462532043));
         $12 = Math_fround(Math_fround($5 * Math_fround(3.0)) + Math_fround(-.11999999731779099));
         $12 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_fround($12 * $12) * Math_fround(.5)) + Math_fround(1.0)));
         $5 = Math_fround(Math_fround($5 * Math_fround(1.8370001316070557)) + Math_fround($10 * Math_fround(7.348000526428223)));
         $5 = Math_fround(Math_fround(Math_fround(Math_fround($12 * $12) * Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround($10 * Math_fround(-.4399999976158142)) + Math_fround(.8399999737739563)), Math_fround(1.0))), Math_fround(0.0)))) * Math_fround(Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_abs(Math_fround(Math_fround($5 + Math_fround(-.5)) - Math_fround(Math_floor($5))))) * Math_fround(10.0)) + Math_fround(-3.1999998092651367)), Math_fround(1.0))), Math_fround(0.0))) * Math_fround(9.0)) + Math_fround(7.0))) * $44);
         $12 = Math_fround(Math_fround($19 * $8) + Math_fround($5 * Math_fround(1.1100000143051147)));
         $16 = Math_fround(Math_fround($16 * $8) + Math_fround($5 * Math_fround(.9700000286102295)));
         $20 = Math_fround(Math_fround($8 * $20) + Math_fround($5 * Math_fround(.8700000047683716)));
         break block38;
        case 0:
         $8 = Math_fround($10 * Math_fround(180.0));
         $10 = Math_fround(Math_floor($8));
         block99 : {
          if (Math_fround(Math_abs($10)) < Math_fround(2147483648.0)) {
           $4 = ~~$10;
           break block99;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $13 = Math_fround($5 * Math_fround(185.0));
         $5 = Math_fround(Math_floor($13));
         block101 : {
          if (Math_fround(Math_abs($5)) < Math_fround(2147483648.0)) {
           $7 = ~~$5;
           break block101;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $9 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $8 = Math_fround($8 - $10);
         $10 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $9) * $8) + $9);
         $19 = $12;
         $6 = Math_imul($24, 1663821211) ^ $35;
         $9 = Math_fround(Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(4.410743770222325e-09)) + Math_fround(.9179999828338623));
         $6 = $4 ^ $18;
         $12 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $5 = Math_fround($9 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $12) * $8) + $12) - $10) * Math_fround($13 - $5)) + $10) * Math_fround(.09000000357627869)));
         $12 = Math_fround($19 * $5);
         $16 = Math_fround($16 * $5);
         $20 = Math_fround($20 * $5);
         break block38;
        case 9:
         $9 = Math_fround($10 * Math_fround(9.0));
         $8 = Math_fround(Math_floor($9));
         block103 : {
          if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
           $4 = ~~$8;
           break block103;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $15 = Math_fround($5 * Math_fround(4.0));
         $13 = Math_fround(Math_floor($15));
         block105 : {
          if (Math_fround(Math_abs($13)) < Math_fround(2147483648.0)) {
           $7 = ~~$13;
           break block105;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $11 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $9 = Math_fround($9 - $8);
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $11) * $9) + $11);
         $6 = $4 ^ $18;
         $11 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $11) * $9) + $11) - $8) * Math_fround($15 - $13)) + $8) * Math_fround(.014000000432133675));
         $13 = Math_fround($10 * Math_fround(62.0));
         $10 = Math_fround(Math_floor($13));
         block107 : {
          if (Math_fround(Math_abs($10)) < Math_fround(2147483648.0)) {
           $4 = ~~$10;
           break block107;
          }
          $4 = -2147483648;
         }
         $4 = Math_imul($4, 1663821211);
         $9 = Math_fround($5 * Math_fround(38.0));
         $5 = Math_fround(Math_floor($9));
         block109 : {
          if (Math_fround(Math_abs($5)) < Math_fround(2147483648.0)) {
           $7 = ~~$5;
           break block109;
          }
          $7 = -2147483648;
         }
         $6 = Math_imul($7, -2062189835);
         $18 = $6 - 2062189835 | 0;
         $7 = $4 + 1663821211 | 0;
         $14 = $18 ^ $7;
         $7 = $6 ^ $7;
         $6 = $6 ^ $4;
         $15 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $13 = Math_fround($13 - $10);
         $10 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($7 >>> 14 ^ $7, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $15) * $13) + $15);
         $19 = $12;
         $6 = Math_imul($24, 1663821211) ^ $35;
         $11 = Math_fround(Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(2.7418136649970393e-09)) + Math_fround(.9589999914169312));
         $6 = $4 ^ $18;
         $12 = Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08));
         $5 = Math_fround(Math_fround($11 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_imul($14 ^ $14 >>> 14, -1105070885) >>> 8 >>> 0) * Math_fround(5.9604644775390625e-08)) - $12) * $13) + $12) - $10) * Math_fround($9 - $5)) + $10) * Math_fround(.02199999988079071))) + $8);
         $12 = Math_fround($19 * $5);
         $16 = Math_fround($16 * $5);
         $20 = Math_fround($5 * $20);
         break block38;
        case 6:
         $6 = Math_imul($24, 1663821211) ^ $35;
         $5 = Math_fround(Math_fround(Math_fround($10 * Math_fround(.05299999937415123)) + Math_fround(.9620000123977661)) + Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(1.2516975234078132e-09)));
         $12 = Math_fround($12 * $5);
         $16 = Math_fround($16 * $5);
         $20 = Math_fround($20 * $5);
         break block38;
        case 3:
        case 18:
         break block65;
        default:
         break block38;
        };
       }
       $6 = Math_imul($24, 1663821211) ^ $35;
       $5 = Math_fround(Math_fround(Math_fround(Math_imul($6 >>> 14 ^ $6, -1105070885) >>> 8 >>> 0) * Math_fround(1.0728835597717534e-09)) + Math_fround(.9909999966621399));
       $12 = Math_fround($12 * $5);
       $16 = Math_fround($16 * $5);
       $20 = Math_fround($20 * $5);
      }
      HEAPF32[$54 >> 2] = $46;
      $5 = Math_fround(Math_min(Math_fround(Math_max($16, Math_fround(0.0))), Math_fround(255.0)));
      block111 : {
       if ($5 < Math_fround(4294967296.0) & $5 >= Math_fround(0.0)) {
        $4 = ~~$5 >>> 0;
        break block111;
       }
       $4 = 0;
      }
      $4 = $4 << 8;
      $5 = Math_fround(Math_min(Math_fround(Math_max($20, Math_fround(0.0))), Math_fround(255.0)));
      block113 : {
       if ($5 < Math_fround(4294967296.0) & $5 >= Math_fround(0.0)) {
        $7 = ~~$5 >>> 0;
        break block113;
       }
       $7 = 0;
      }
      $4 = $7 | $4;
      $18 = $72 + $53 | 0;
      $5 = Math_fround(Math_min(Math_fround(Math_max($12, Math_fround(0.0))), Math_fround(255.0)));
      block115 : {
       if ($5 < Math_fround(4294967296.0) & $5 >= Math_fround(0.0)) {
        $7 = ~~$5 >>> 0;
        break block115;
       }
       $7 = 0;
      }
      HEAP32[$18 >> 2] = $4 | $7 << 16 | -16777216;
     }
     $26 = Math_fround($26 + $50);
     $25 = Math_fround($25 + $51);
     $45 = $45 + 1 | 0;
     $24 = $24 + 1 | 0;
     if (($24 | 0) != ($48 | 0)) {
      continue
     }
     break;
    };
    $32 = $32 + 1 | 0;
    if (($32 | 0) != ($49 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function drawModel_28Model_20const__29($0) {
  var $1 = Math_fround(0), $2 = 0, $3 = Math_fround(0), $4 = Math_fround(0), $5 = 0, $6 = Math_fround(0), $7 = 0, $8 = Math_fround(0), $9 = Math_fround(0), $10 = Math_fround(0), $11 = Math_fround(0), $12 = 0, $13 = 0, $14 = Math_fround(0), $15 = Math_fround(0), $16 = Math_fround(0), $17 = 0, $18 = Math_fround(0), $19 = Math_fround(0), $20 = 0, $21 = Math_fround(0), $22 = Math_fround(0), $23 = Math_fround(0), $24 = Math_fround(0), $25 = 0, $26 = 0, $27 = Math_fround(0), $28 = 0, $29 = 0, $30 = Math_fround(0), $31 = Math_fround(0), $32 = Math_fround(0), $33 = Math_fround(0), $34 = Math_fround(0), $35 = 0, $36 = Math_fround(0), $37 = Math_fround(0), $38 = Math_fround(0), $39 = Math_fround(0), $40 = Math_fround(0), $41 = 0, $42 = 0, $43 = Math_fround(0), $44 = Math_fround(0), $45 = Math_fround(0), $46 = Math_fround(0), $47 = 0, $48 = Math_fround(0), $49 = Math_fround(0), $50 = Math_fround(0), $51 = Math_fround(0), $52 = Math_fround(0), $53 = Math_fround(0), $54 = Math_fround(0), $55 = 0, $56 = Math_fround(0), $57 = Math_fround(0), $58 = Math_fround(0), $59 = 0, $60 = Math_fround(0), $61 = Math_fround(0), $62 = Math_fround(0), $63 = Math_fround(0), $64 = Math_fround(0), $65 = Math_fround(0), $66 = Math_fround(0), $67 = Math_fround(0), $68 = Math_fround(0), $69 = Math_fround(0), $70 = Math_fround(0), $71 = Math_fround(0), $72 = Math_fround(0), $73 = Math_fround(0), $74 = Math_fround(0), $75 = Math_fround(0), $76 = Math_fround(0), $77 = Math_fround(0), $78 = Math_fround(0), $79 = Math_fround(0), $80 = Math_fround(0), $81 = Math_fround(0), $82 = Math_fround(0), $83 = Math_fround(0), $84 = Math_fround(0), $85 = Math_fround(0), $86 = Math_fround(0), $87 = Math_fround(0), $88 = Math_fround(0), $89 = Math_fround(0), $90 = Math_fround(0);
  $13 = __stack_pointer - 256 | 0;
  __stack_pointer = $13;
  $26 = HEAP32[$0 >> 2];
  if (($26 | 0) > 0) {
   $11 = HEAPF32[7450252];
   $19 = HEAPF32[7450254];
   $1 = Math_fround(Math_fround($11 * Math_fround(.25)) + Math_fround($19 * Math_fround(.10999999940395355)));
   $30 = HEAPF32[7450257];
   $49 = Math_fround($1 + $30);
   $31 = HEAPF32[7450256];
   $50 = Math_fround($1 + $31);
   $43 = HEAPF32[7450255];
   $51 = Math_fround($1 + $43);
   $36 = Math_fround(Math_fround(Math_fround($19 * Math_fround(.3101673126220703)) + $30) + Math_fround($11 * Math_fround(.3023020327091217)));
   $37 = Math_fround(Math_fround(Math_fround($19 * Math_fround(.27104711532592773)) + $31) + Math_fround($11 * Math_fround(.33784741163253784)));
   $44 = Math_fround(Math_fround(Math_fround($19 * Math_fround(.24310410022735596)) + $43) + Math_fround($11 * Math_fround(.3604370355606079)));
   $45 = Math_fround(Math_fround(Math_fround(Math_fround($19 * Math_fround(.3478296101093292)) + $30) + Math_fround($11 * Math_fround(.2760940194129944))) * Math_fround(.9919999837875366));
   $38 = Math_fround(Math_fround(Math_fround(Math_fround($19 * Math_fround(.3039592206478119)) + $31) + Math_fround($11 * Math_fround(.30855780839920044))) * Math_fround(.9919999837875366));
   $27 = Math_fround(Math_fround(Math_fround(Math_fround($19 * Math_fround(.272623211145401)) + $43) + Math_fround($11 * Math_fround(.3291890323162079))) * Math_fround(.9919999837875366));
   $1 = Math_fround(Math_fround($19 * Math_fround(26.0)) * Math_fround(Math_fround(1.0) - $11));
   $39 = Math_fround(Math_fround(Math_fround($11 * Math_fround(122.0)) + Math_fround(113.0)) + Math_fround($1 * Math_fround(1.1100000143051147)));
   $32 = Math_fround(Math_fround(Math_fround($11 * Math_fround(146.0)) + Math_fround(105.0)) + Math_fround($1 * Math_fround(.9700000286102295)));
   $40 = Math_fround(Math_fround(Math_fround($11 * Math_fround(153.0)) + Math_fround(102.0)) + Math_fround($1 * Math_fround(.8700000047683716)));
   $46 = HEAPF32[7450253];
   $1 = Math_fround(Math_fround($11 * Math_fround(52.78000259399414)) + Math_fround(84.0));
   $60 = Math_fround(Math_fround($46 * Math_fround(Math_fround(Math_fround($11 * Math_fround(10.010000228881836)) + Math_fround(244.0)) - $1)) + $1);
   $1 = Math_fround(Math_fround($11 * Math_fround(58.98599624633789)) + Math_fround(52.0));
   $61 = Math_fround(Math_fround($46 * Math_fround(Math_fround(Math_fround($11 * Math_fround(11.186999320983887)) + Math_fround(221.0)) - $1)) + $1);
   $1 = Math_fround(Math_fround($11 * Math_fround(62.93000030517578)) + Math_fround(32.0));
   $62 = Math_fround(Math_fround($46 * Math_fround(Math_fround(Math_fround($11 * Math_fround(11.9350004196167)) + Math_fround(194.0)) - $1)) + $1);
   $63 = Math_fround($11 * Math_fround(43.0));
   $64 = Math_fround($11 * Math_fround(36.0));
   $65 = Math_fround($11 * Math_fround(67.0));
   $66 = Math_fround($11 * Math_fround(90.0));
   $67 = Math_fround($11 * Math_fround(86.0));
   $68 = Math_fround($11 * Math_fround(141.0));
   $69 = Math_fround($11 * Math_fround(.17000000178813934));
   $52 = HEAPF32[7450240];
   $70 = Math_fround($52 * Math_fround(.9330000281333923));
   $1 = Math_fround($11 + $19);
   $71 = Math_fround($1 * Math_fround(16.0));
   $72 = Math_fround(Math_fround($11 * Math_fround(-.8600000143051147)) + Math_fround(1.1200000047683716));
   $53 = Math_fround($1 * Math_fround(.1899999976158142));
   $54 = Math_fround(Math_fround($11 * Math_fround(1.1490000486373901)) + Math_fround(.08100000023841858));
   $73 = Math_fround(Math_fround($11 * Math_fround(.41999998688697815)) + Math_fround(.11999999731779099));
   $74 = HEAPF32[7450251];
   $75 = HEAPF32[7450250];
   $76 = HEAPF32[7450249];
   $33 = HEAPF32[6730236];
   $57 = HEAPF32[6730235];
   $34 = HEAPF32[6730234];
   $77 = HEAPF32[7450248];
   $78 = HEAPF32[7450247];
   $79 = HEAPF32[7450246];
   $80 = HEAPF32[7450245];
   $81 = HEAPF32[7450244];
   $82 = HEAPF32[7450243];
   $83 = HEAPF32[7450242];
   $84 = HEAPF32[7450241];
   $85 = Math_fround(HEAP32[6730230]);
   $86 = Math_fround(HEAP32[6730229]);
   $12 = 26920960;
   $5 = $0;
   $7 = HEAPU8[26920932];
   $2 = $7;
   while (1) {
    $28 = $5 + 20 | 0;
    $20 = HEAPU8[$28 | 0];
    $17 = $20 & 63;
    $35 = HEAP8[$5 + 16 | 0];
    $29 = HEAP8[$5 + 15 | 0];
    $47 = HEAP8[$5 + 14 | 0];
    $4 = Math_fround(HEAP16[$5 + 12 >> 1]);
    $3 = Math_fround($4 * Math_fround(1.6666666488163173e-04));
    $41 = HEAP16[$5 + 10 >> 1];
    $8 = Math_fround(HEAP16[$5 + 8 >> 1]);
    $6 = Math_fround($8 * Math_fround(1.6666666488163173e-04));
    $42 = HEAP16[$5 + 26 >> 1];
    $55 = HEAP16[$5 + 24 >> 1];
    $20 = $20 << 24 >> 24;
    block6 : {
     block1 : {
      if (!($2 & 255)) {
       break block1
      }
      block2 : {
       if (($20 | 0) > 63) {
        break block2
       }
       if (($20 | 0) < -64 & $34 > Math_fround(3.0)) {
        break block2
       }
       if ($20 >>> 0 > 4294967231 & $33 < Math_fround(-5.0)) {
        break block2
       }
       block3 : {
        if ($34 <= Math_fround(3.0)) {
         break block3
        }
        if ($6 <= Math_fround(2.7799999713897705)) {
         break block3
        }
        if (($17 | 0) != 4) {
         break block2
        }
       }
       block4 : {
        if ($34 >= Math_fround(-3.0)) {
         break block4
        }
        if ($6 >= Math_fround(-2.74399995803833)) {
         break block4
        }
        if (($17 | 0) != 4) {
         break block2
        }
       }
       block5 : {
        if ($33 <= Math_fround(5.0)) {
         break block5
        }
        if ($3 <= Math_fround(4.835000038146973)) {
         break block5
        }
        if (($17 | 0) != 4) {
         break block2
        }
       }
       if ($33 >= Math_fround(-5.0)) {
        break block1
       }
       if ($3 >= Math_fround(-4.730000019073486)) {
        break block1
       }
       if (($17 | 0) == 4) {
        break block1
       }
      }
      HEAP32[$12 + 32 >> 2] = 32;
      $2 = 1;
      break block6;
     }
     $23 = Math_fround($35 | 0);
     $56 = Math_fround($23 * Math_fround(.007936508394777775));
     $1 = Math_fround($41 | 0);
     $9 = Math_fround($1 * Math_fround(1.6666666488163173e-04));
     $15 = Math_fround(Math_fround($42 | 0) * Math_fround(1.6666666488163173e-04));
     $24 = Math_fround($55 | 0);
     $16 = Math_fround($24 * Math_fround(1.6666666488163173e-04));
     block8 : {
      block7 : {
       block10 : {
        block9 : {
         $35 = $17 - 3 | 0;
         switch ($35 | 0) {
         case 6:
          break block10;
         case 0:
          break block7;
         case 5:
          break block9;
         default:
          break block8;
         };
        }
        $6 = Math_fround(Math_fround($52 * $15) + $6);
        $3 = Math_fround(Math_fround($52 * Math_fround($16 - $3)) + $3);
        $15 = Math_fround($1 * Math_fround(6.000000212225132e-05));
        $16 = Math_fround($56 + Math_fround(.5));
        break block8;
       }
       $9 = Math_fround(Math_fround(Math_fround($16 - $9) * $70) + $9);
       $1 = Math_fround($9 * Math_fround(10.449999809265137));
       $15 = Math_fround(Math_fround(Math_fround(Math_fround(Math_floor($1)) - $1) * Math_fround(.6499999761581421)) + Math_fround(.824999988079071));
       break block8;
      }
      $16 = Math_fround(Math_fround($4 * Math_fround(1.1833332973765209e-04)) + Math_fround($8 * Math_fround(6.399999838322401e-04)));
      $15 = Math_fround($1 * Math_fround(3.3333332976326346e-04));
     }
     $1 = Math_fround($3 - $33);
     $87 = Math_fround($80 * $1);
     $4 = Math_fround($6 - $34);
     $88 = Math_fround($81 * $4);
     $8 = Math_fround($9 - $57);
     $89 = Math_fround(Math_fround($78 * $8) + Math_fround($79 * $4));
     $90 = Math_fround($77 * $1);
     $10 = Math_fround(Math_fround(Math_fround($83 * $8) + Math_fround($84 * $4)) + Math_fround($82 * $1));
     block12 : {
      if (!($10 > Math_fround(.04100000113248825))) {
       $4 = Math_fround(0.0);
       $8 = Math_fround(0.0);
       $1 = Math_fround(0.0);
       if ($10 <= Math_fround(-.4000000059604645)) {
        break block12
       }
      }
      $2 = $17 - 4 | 0;
      $41 = ($2 & 1) << 31 | ($2 & -2) >>> 1;
      if ($41 >>> 0 < 8) {
       $4 = Math_fround(1.0);
       $2 = $7;
       $8 = Math_fround(1.0);
       $1 = Math_fround(1.0);
       if (153 >>> $41 & 1) {
        break block12
       }
      }
      $58 = Math_fround($47 | 0);
      $18 = Math_fround(HEAPU8[$5 + 19 | 0]);
      $14 = Math_fround(HEAPU8[$5 + 18 | 0]);
      $21 = Math_fround(HEAPU8[$5 + 17 | 0]);
      $2 = $7;
      $4 = $40;
      $8 = $32;
      $1 = $39;
      block18 : {
       switch ($17 - 5 | 0) {
       case 2:
        $1 = Math_fround($54 * $18);
        $8 = Math_fround($54 * $14);
        $4 = Math_fround($54 * $21);
        break block12;
       case 3:
        $1 = Math_fround($24 * Math_fround(.003549999790266156));
        $4 = Math_fround(Math_fround(Math_fround(Math_fround($23 * Math_fround(.002698412863537669)) + Math_fround(.8299999833106995)) + Math_fround(Math_fround($1 - Math_fround(Math_floor($1))) * Math_fround(.12200000137090683))) * Math_fround(Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround($9 * Math_fround(.7300000190734863)), Math_fround(1.0))), Math_fround(0.0))) * Math_fround(.20399999618530273)) + Math_fround(.7960000038146973)));
        $1 = Math_fround(Math_fround($9 * Math_fround(6.0)) + Math_fround(-.6000000238418579));
        $1 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_fround($1 * $1) * Math_fround(.5)) + Math_fround(1.0)));
        $8 = Math_fround(Math_fround(Math_fround($1 * $1) * Math_fround(-.09300000220537186)) + Math_fround(1.0));
        $1 = Math_fround(Math_fround($9 * Math_fround(8.0)) + Math_fround(-22.27199935913086));
        $1 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_fround($1 * $1) * Math_fround(.5)) + Math_fround(1.0)));
        $4 = Math_fround($4 * Math_fround($8 + Math_fround(Math_fround($1 * $1) * Math_fround(-.12600000202655792))));
        $1 = Math_fround($4 * $60);
        $8 = Math_fround($4 * $61);
        $4 = Math_fround($4 * $62);
        break block12;
       case 4:
        $1 = ($42 | 0) > 2e3 ? Math_fround(.6600000262260437) : Math_fround(.5);
        $4 = Math_fround($73 + Math_fround(Math_fround(Math_fround($1 * Math_fround(.1899999976158142)) + Math_fround(.17000000178813934)) * $46));
        $3 = Math_fround($1 * $46);
        $6 = Math_fround(Math_fround(Math_fround($9 * Math_fround(.03999999910593033)) + Math_fround(.9399999976158142)) + Math_fround($58 * Math_fround(2.7777778450399637e-04)));
        $1 = Math_fround(Math_fround(Math_fround($4 * $18) + Math_fround($3 * Math_fround(104.0))) * $6);
        $8 = Math_fround(Math_fround(Math_fround($4 * $14) + Math_fround($3 * Math_fround(75.0))) * $6);
        $4 = Math_fround(Math_fround(Math_fround($4 * $21) + Math_fround($3 * Math_fround(35.0))) * $6);
        break block12;
       case 0:
        $1 = Math_fround(Math_max(Math_fround(Math_fround(Math_abs($6)) + Math_fround(-2.4700000286102295)), Math_fround(Math_fround(Math_abs($3)) + Math_fround(-4.639999866485596))));
        $4 = Math_fround(Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround($1 + $1), Math_fround(1.0))), Math_fround(0.0))) * Math_fround(-.23999999463558197)) + Math_fround(.9900000095367432));
        $6 = Math_fround(Math_fround(Math_fround($6 * Math_fround(-.03799999877810478)) + Math_fround(.14000000059604645)) * $19);
        $1 = Math_fround(Math_fround($3 * Math_fround(.4608294665813446)) + Math_fround(.4746543765068054));
        $1 = Math_fround(Math_fround($1 - Math_fround(Math_floor($1))) + Math_fround(-.5));
        $1 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_fround($1 * $1) * Math_fround(17.0)) + Math_fround(1.0)));
        $3 = Math_fround(Math_fround(Math_fround(Math_fround($1 * $1) * Math_fround(.10999999940395355)) + Math_fround(.2240000069141388)) * $11);
        $1 = Math_fround(Math_fround($4 * $18) * Math_fround(Math_fround(Math_fround($6 * Math_fround(1.1100000143051147)) + $30) + Math_fround($3 * Math_fround(.9100000262260437))));
        $8 = Math_fround(Math_fround($4 * $14) * Math_fround(Math_fround(Math_fround($6 * Math_fround(.9700000286102295)) + $31) + Math_fround($3 * Math_fround(1.0169999599456787))));
        $4 = Math_fround(Math_fround($4 * $21) * Math_fround(Math_fround(Math_fround($6 * Math_fround(.8700000047683716)) + $43) + Math_fround($3 * Math_fround(1.0850000381469727))));
        break block12;
       case 1:
        break block12;
       default:
        break block18;
       };
      }
      $48 = Math_fround(HEAPU8[$5 + 21 | 0]);
      $1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPU8[$5 + 22 | 0]) * Math_fround(1.4784315135329962e-03)) + Math_fround(.05700000002980232)) * Math_fround(Math_fround($48 * Math_fround(.002078431425616145)) + Math_fround(.4699999988079071))) * $19);
      $4 = Math_fround(Math_fround($48 * Math_fround(3.1764707528054714e-03)) + Math_fround(.1899999976158142));
      $8 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPU8[$5 + 23 | 0]) * Math_fround(.00141176488250494)) + Math_fround(.03700000047683716)) * Math_fround(Math_fround($48 * Math_fround(.001882352982647717)) + Math_fround(.5199999809265137))) * $11);
      $23 = Math_fround(Math_fround(Math_fround($1 * Math_fround(1.1100000143051147)) + Math_fround($30 * $4)) + Math_fround($8 * Math_fround(.9100000262260437)));
      $24 = Math_fround(Math_fround(Math_fround($1 * Math_fround(.9700000286102295)) + Math_fround($31 * $4)) + Math_fround($8 * Math_fround(1.0169999599456787)));
      $22 = Math_fround(Math_fround(Math_fround($1 * Math_fround(.8700000047683716)) + Math_fround($43 * $4)) + Math_fround($8 * Math_fround(1.0850000381469727)));
      $4 = $27;
      $8 = $38;
      $1 = $45;
      block27 : {
       block22 : {
        block20 : {
         block21 : {
          block19 : {
           switch ($35 | 0) {
           case 10:
            break block12;
           case 0:
           case 8:
           case 17:
            break block19;
           case 11:
            break block21;
           case 13:
            break block22;
           default:
            break block20;
           };
          }
          if (!($3 >= Math_fround(-4.800000190734863))) {
           $1 = Math_fround($9 + Math_fround(-2.2119998931884766));
           $8 = Math_fround(Math_fround(Math_fround($1 * $1) * Math_fround(1.625)) + Math_fround(1.0));
           $1 = Math_fround(Math_abs($6));
           $4 = Math_fround(Math_fround(Math_min(Math_fround(Math_min(Math_fround(Math_abs(Math_fround($1 + Math_fround(-.44999998807907104)))), Math_fround(Math_abs(Math_fround($1 + Math_fround(-1.725000023841858)))))), Math_fround(Math_abs(Math_fround($1 + Math_fround(-2.740000009536743)))))) / Math_fround(Math_fround($9 * Math_fround(-.45500001311302185)) + Math_fround(1.3720449209213257)));
           $4 = Math_fround(Math_fround(1.0) / Math_fround($8 * Math_fround(Math_fround(Math_fround($4 * $4) * Math_fround(1.850000023841858)) + Math_fround(1.0))));
           $4 = Math_fround($4 * $4);
           $1 = Math_fround($1 + Math_fround(-2.072999954223633));
           $1 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_fround($1 * $1) * Math_fround(95.0)) + Math_fround(1.0)));
           $8 = Math_fround(Math_fround($1 * $1) * Math_fround(.38999998569488525));
           $1 = Math_fround($9 + Math_fround(-.06599999964237213));
           $1 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround(Math_fround($1 * $1) * Math_fround(14.0)) + Math_fround(1.0)));
           $3 = Math_fround($8 + Math_fround(Math_fround($1 * $1) * Math_fround(.36000001430511475)));
           $1 = Math_fround(Math_fround(Math_fround($4 * $63) + Math_fround($3 * $64)) + Math_fround($23 * $18));
           $8 = Math_fround(Math_fround(Math_fround($4 * $65) + Math_fround($3 * $66)) + Math_fround($24 * $14));
           $4 = Math_fround(Math_fround(Math_fround($4 * $67) + Math_fround($3 * $68)) + Math_fround($22 * $21));
           if (($17 | 0) != 11) {
            break block12
           }
           $22 = $1;
           $1 = Math_fround($6 + Math_fround(-1.0260000228881836));
           $6 = Math_fround($1 * $1);
           $1 = Math_fround($9 + Math_fround(-1.6950000524520874));
           $1 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround($6 + Math_fround(Math_fround($1 * $1) * Math_fround(2.5))) + Math_fround(1.0)));
           $3 = Math_fround(Math_fround($1 * $1) * $72);
           $1 = Math_fround($22 + Math_fround($3 * Math_fround(70.0)));
           $8 = Math_fround($8 + Math_fround($3 * Math_fround(36.0)));
           $4 = Math_fround($4 + Math_fround($3 * Math_fround(14.0)));
           break block12;
          }
          block25 : {
           switch ($17 - 13 | 0) {
           case 0:
            break block12;
           case 1:
            break block21;
           case 3:
            break block22;
           case 7:
            break block25;
           default:
            break block20;
           };
          }
          $1 = Math_fround($9 + Math_fround(-2.3499999046325684));
          $4 = Math_fround(Math_fround($1 * $1) * Math_fround(1.5));
          $1 = Math_fround(Math_fround($3 * Math_fround(.4608294665813446)) + Math_fround(.4746543765068054));
          $1 = Math_fround(Math_fround($1 - Math_fround(Math_floor($1))) + Math_fround(-.5));
          $1 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround($4 + Math_fround(Math_fround($1 * $1) * Math_fround(11.5))) + Math_fround(1.0)));
          $4 = Math_fround(Math_fround($1 * $1) * $69);
          $2 = ($20 | 0) > 63;
          $1 = Math_fround(($2 ? $49 : Math_fround(Math_fround($4 * Math_fround(.9100000262260437)) + $23)) * $18);
          $8 = Math_fround(($2 ? $50 : Math_fround(Math_fround($4 * Math_fround(1.0169999599456787)) + $24)) * $14);
          $4 = Math_fround(($2 ? $51 : Math_fround(Math_fround($4 * Math_fround(1.0850000381469727)) + $22)) * $21);
          $2 = $7;
          break block12;
         }
         $4 = $44;
         $8 = $37;
         $1 = $36;
         break block12;
        }
        $2 = ($20 | 0) > 63;
        $1 = Math_fround(($2 ? $49 : $23) * $18);
        $8 = Math_fround(($2 ? $50 : $24) * $14);
        $4 = Math_fround(($2 ? $51 : $22) * $21);
        if ($17 >>> 0 > 17) {
         $2 = $7;
         break block12;
        }
        if (1 << $17 & 196615) {
         break block27
        }
        $2 = $7;
        break block12;
       }
       $2 = ($20 | 0) > 63;
       $1 = Math_fround(($2 ? $49 : Math_fround(Math_fround($23 * Math_fround(.8600000143051147)) + $53)) * $18);
       $8 = Math_fround(($2 ? $50 : Math_fround(Math_fround($24 * Math_fround(.8600000143051147)) + $53)) * $14);
       $4 = Math_fround(($2 ? $51 : Math_fround(Math_fround($22 * Math_fround(.8600000143051147)) + $53)) * $21);
      }
      $2 = ($17 | 0) == 2;
      $18 = Math_fround(1.0);
      $9 = Math_fround($57 - $9);
      $6 = Math_fround($34 - $6);
      $3 = Math_fround($33 - $3);
      $14 = Math_fround(Math_fround(1.0) / Math_fround(Math_sqrt(Math_fround(Math_max(Math_fround(Math_fround(Math_fround($9 * $9) + Math_fround($6 * $6)) + Math_fround($3 * $3)), Math_fround(9.999999974752427e-07))))));
      $6 = Math_fround($14 * $6);
      $22 = $6;
      $21 = Math_fround($14 * $9);
      $23 = Math_fround($29 | 0);
      $24 = Math_fround($23 * Math_fround(.007936508394777775));
      $6 = Math_fround($58 * Math_fround(.007936508394777775));
      $14 = Math_fround($14 * $3);
      $9 = Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround($21 * $24) + Math_fround($22 * $6)) + Math_fround($14 * $56)), Math_fround(1.0))), Math_fround(0.0)));
      $3 = Math_fround($9 + $9);
      $22 = Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_max(Math_fround($22 - Math_fround($3 * $6)), Math_fround(Math_fround(Math_fround($3 * $56) - $14) * Math_fround(.6899999976158142)))) * Math_fround(2.25)) + Math_fround(-1.0575000047683716)), Math_fround(1.0))), Math_fround(0.0)));
      $14 = Math_fround(Math_fround($3 * $24) - $21);
      $3 = Math_fround(Math_max(Math_fround(Math_min($14, Math_fround(1.0))), Math_fround(0.0)));
      $3 = Math_fround($3 * $3);
      $3 = Math_fround(Math_fround($3 * $3) * $11);
      $21 = Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_abs($14)) * Math_fround(-1.25)) + Math_fround(1.1200000047683716)), Math_fround(1.0))), Math_fround(0.0)));
      $9 = Math_fround(Math_fround(1.0) - $9);
      $9 = Math_fround($9 * $9);
      block28 : {
       block30 : {
        switch ($17 - 1 | 0) {
        default:
         $18 = $2 ? Math_fround(.28999999165534973) : Math_fround(.1599999964237213);
         break block28;
        case 0:
         break block28;
        case 16:
         break block30;
        };
       }
       $18 = Math_fround(.38999998569488525);
      }
      $18 = Math_fround($18 * Math_fround(Math_fround($48 * Math_fround(.002745098201557994)) + Math_fround(.30000001192092896)));
      $14 = Math_fround($71 * $9);
      $9 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($9 * Math_fround(.7200000286102295)) + Math_fround(.2800000011920929)) * $19) * $21) * $22);
      $1 = Math_fround(Math_fround($18 * Math_fround(Math_fround(Math_fround($3 * Math_fround(26.39000129699707)) + $14) + Math_fround($9 * Math_fround(74.37000274658203)))) + $1);
      $8 = Math_fround(Math_fround($18 * Math_fround(Math_fround(Math_fround($3 * Math_fround(29.492998123168945)) + $14) + Math_fround($9 * Math_fround(64.99000549316406)))) + $8);
      $4 = Math_fround(Math_fround($18 * Math_fround(Math_fround(Math_fround($3 * Math_fround(31.46500015258789)) + $14) + Math_fround($9 * Math_fround(58.290000915527344)))) + $4);
      if (!$2) {
       $2 = $7;
       break block12;
      }
      $3 = Math_fround(Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(-$6), Math_fround(1.0))), Math_fround(0.0))) * $19) * Math_fround(Math_fround($23 * Math_fround(3.5714285913854837e-03)) + Math_fround(.550000011920929)));
      $1 = Math_fround($1 + Math_fround($3 * Math_fround(32.0)));
      $8 = Math_fround($8 + Math_fround($3 * Math_fround(26.0)));
      $4 = Math_fround($4 + Math_fround($3 * Math_fround(21.0)));
      $2 = $7;
     }
     $6 = Math_fround($88 + $87);
     $3 = Math_fround($89 + $90);
     $5 = 16;
     if (!($10 < Math_fround(.04100000113248825))) {
      $10 = Math_fround(Math_fround(1.0) / $10);
      $9 = Math_fround($75 * $10);
      $3 = Math_fround($74 - Math_fround($9 * $3));
      $6 = Math_fround(Math_fround($9 * $6) + $76);
      $5 = ($3 < Math_fround(0.0) ? 4 : ($3 > $85) << 3) | ($6 < Math_fround(0.0) ? 1 : ($6 > $86) << 1);
      $16 = Math_fround($10 * $16);
      $15 = Math_fround($10 * $15);
     }
     HEAPF32[$12 >> 2] = $6;
     HEAP32[$12 + 32 >> 2] = $5;
     HEAPF32[$12 + 28 >> 2] = $15;
     HEAPF32[$12 + 24 >> 2] = $16;
     HEAPF32[$12 + 20 >> 2] = $1;
     HEAPF32[$12 + 16 >> 2] = $8;
     HEAPF32[$12 + 12 >> 2] = $4;
     HEAPF32[$12 + 8 >> 2] = $10;
     HEAPF32[$12 + 4 >> 2] = $3;
    }
    $12 = $12 + 36 | 0;
    $5 = $28;
    $25 = $25 + 1 | 0;
    if (($25 | 0) < ($26 | 0)) {
     continue
    }
    break;
   };
  }
  if (HEAP32[$0 + 4 >> 2] > 0) {
   $2 = $13 + 112 | 0;
   $41 = $2 + 108 | 0;
   $35 = $2 + 72 | 0;
   $55 = $2 + 36 | 0;
   $26 = $13 + 84 | 0;
   $28 = $13 + 48 | 0;
   $17 = $13 | 12;
   $20 = 0;
   while (1) {
    $2 = Math_imul($20, 12) + $0 | 0;
    $7 = Math_imul(HEAP32[$2 + 1600012 >> 2], 36);
    $25 = HEAP32[$7 + 26920992 >> 2];
    $12 = HEAP32[$2 + 1600008 >> 2];
    $5 = Math_imul($12, 36);
    $29 = HEAP32[$5 + 26920992 >> 2];
    $2 = Math_imul(HEAP32[$2 + 1600016 >> 2], 36);
    $47 = HEAP32[$2 + 26920992 >> 2];
    block34 : {
     if ($25 & $29 & $47) {
      break block34
     }
     $59 = $47 | ($25 | $29);
     if ($59 & 32) {
      break block34
     }
     $2 = $2 + 26920960 | 0;
     $7 = $7 + 26920960 | 0;
     $5 = $5 + 26920960 | 0;
     $42 = HEAPU8[(Math_imul($12, 20) + $0 | 0) + 20 | 0] & 63;
     if (!($59 & 16)) {
      triangle_28Proj_20const__2c_20Proj_20const__2c_20Proj_20const__2c_20int_29($5, $7, $2, $42);
      break block34;
     }
     $12 = $5 + 12 | 0;
     $6 = HEAPF32[$5 + 28 >> 2];
     $3 = HEAPF32[$5 + 24 >> 2];
     $10 = HEAPF32[$5 + 8 >> 2];
     $15 = HEAPF32[$5 + 4 >> 2];
     $16 = HEAPF32[$5 >> 2];
     block37 : {
      if (($29 | 0) == 16) {
       $5 = HEAP32[$12 + 4 >> 2];
       HEAP32[$17 >> 2] = HEAP32[$12 >> 2];
       HEAP32[$17 + 4 >> 2] = $5;
       HEAP32[$17 + 8 >> 2] = HEAP32[$12 + 8 >> 2];
       break block37;
      }
      $5 = HEAP32[$12 + 4 >> 2];
      HEAP32[$17 >> 2] = HEAP32[$12 >> 2];
      HEAP32[$17 + 4 >> 2] = $5;
      HEAP32[$17 + 8 >> 2] = HEAP32[$12 + 8 >> 2];
      $10 = Math_fround(Math_fround(1.0) / $10);
      $1 = HEAPF32[7450250];
      $15 = Math_fround(Math_fround(Math_fround(HEAPF32[7450251] - $15) * $10) / $1);
      $16 = Math_fround(Math_fround(Math_fround($16 - HEAPF32[7450249]) * $10) / $1);
      $6 = Math_fround($6 * $10);
      $3 = Math_fround($3 * $10);
     }
     HEAPF32[$13 + 28 >> 2] = $6;
     HEAPF32[$13 + 24 >> 2] = $3;
     HEAPF32[$13 + 8 >> 2] = $10;
     HEAPF32[$13 + 4 >> 2] = $15;
     HEAPF32[$13 >> 2] = $16;
     $5 = $7 + 12 | 0;
     $6 = HEAPF32[$7 + 28 >> 2];
     $3 = HEAPF32[$7 + 24 >> 2];
     $10 = HEAPF32[$7 + 8 >> 2];
     $15 = HEAPF32[$7 + 4 >> 2];
     $16 = HEAPF32[$7 >> 2];
     block39 : {
      if (($25 | 0) == 16) {
       $7 = HEAP32[$5 + 4 >> 2];
       HEAP32[$28 >> 2] = HEAP32[$5 >> 2];
       HEAP32[$28 + 4 >> 2] = $7;
       HEAP32[$28 + 8 >> 2] = HEAP32[$5 + 8 >> 2];
       break block39;
      }
      $7 = HEAP32[$5 + 4 >> 2];
      HEAP32[$28 >> 2] = HEAP32[$5 >> 2];
      HEAP32[$28 + 4 >> 2] = $7;
      HEAP32[$28 + 8 >> 2] = HEAP32[$5 + 8 >> 2];
      $10 = Math_fround(Math_fround(1.0) / $10);
      $1 = HEAPF32[7450250];
      $15 = Math_fround(Math_fround(Math_fround(HEAPF32[7450251] - $15) * $10) / $1);
      $16 = Math_fround(Math_fround(Math_fround($16 - HEAPF32[7450249]) * $10) / $1);
      $6 = Math_fround($6 * $10);
      $3 = Math_fround($3 * $10);
     }
     HEAPF32[$13 + 64 >> 2] = $6;
     HEAPF32[$13 + 60 >> 2] = $3;
     HEAPF32[$13 + 44 >> 2] = $10;
     HEAPF32[$13 + 40 >> 2] = $15;
     HEAPF32[$13 + 36 >> 2] = $16;
     $7 = $2 + 12 | 0;
     $6 = HEAPF32[$2 + 28 >> 2];
     $3 = HEAPF32[$2 + 24 >> 2];
     $10 = HEAPF32[$2 + 8 >> 2];
     $15 = HEAPF32[$2 + 4 >> 2];
     $16 = HEAPF32[$2 >> 2];
     block41 : {
      if (($47 | 0) == 16) {
       $2 = HEAP32[$7 + 4 >> 2];
       HEAP32[$26 >> 2] = HEAP32[$7 >> 2];
       HEAP32[$26 + 4 >> 2] = $2;
       HEAP32[$26 + 8 >> 2] = HEAP32[$7 + 8 >> 2];
       $40 = HEAPF32[7450251];
       $32 = HEAPF32[7450250];
       $11 = HEAPF32[7450249];
       break block41;
      }
      $2 = HEAP32[$7 + 4 >> 2];
      HEAP32[$26 >> 2] = HEAP32[$7 >> 2];
      HEAP32[$26 + 4 >> 2] = $2;
      HEAP32[$26 + 8 >> 2] = HEAP32[$7 + 8 >> 2];
      $40 = HEAPF32[7450251];
      $10 = Math_fround(Math_fround(1.0) / $10);
      $32 = HEAPF32[7450250];
      $15 = Math_fround(Math_fround(Math_fround($40 - $15) * $10) / $32);
      $11 = HEAPF32[7450249];
      $16 = Math_fround(Math_fround(Math_fround($16 - $11) * $10) / $32);
      $6 = Math_fround($6 * $10);
      $3 = Math_fround($3 * $10);
     }
     HEAPF32[$13 + 100 >> 2] = $6;
     HEAPF32[$13 + 96 >> 2] = $3;
     HEAPF32[$13 + 80 >> 2] = $10;
     HEAPF32[$13 + 76 >> 2] = $15;
     HEAPF32[$13 + 72 >> 2] = $16;
     $15 = Math_fround($32 * Math_fround(24.390243530273438));
     $12 = 0;
     $16 = Math_fround(HEAP32[6730230]);
     $9 = Math_fround(HEAP32[6730229]);
     $25 = 1;
     $7 = 0;
     while (1) {
      $2 = $12 + $13 | 0;
      $44 = HEAPF32[$2 + 28 >> 2];
      $45 = HEAPF32[$2 + 24 >> 2];
      $3 = HEAPF32[$2 + 20 >> 2];
      $10 = HEAPF32[$2 + 16 >> 2];
      $6 = HEAPF32[$2 + 12 >> 2];
      $36 = HEAPF32[$2 + 4 >> 2];
      $5 = Math_imul(($12 | 0) != 72 ? $25 : 0, 36) + $13 | 0;
      $18 = HEAPF32[$5 + 28 >> 2];
      $14 = HEAPF32[$5 + 24 >> 2];
      $21 = HEAPF32[$5 + 20 >> 2];
      $33 = HEAPF32[$5 + 16 >> 2];
      $34 = HEAPF32[$5 + 12 >> 2];
      $19 = HEAPF32[$5 + 8 >> 2];
      $30 = HEAPF32[$5 + 4 >> 2];
      $31 = HEAPF32[$5 >> 2];
      $37 = HEAPF32[$2 >> 2];
      $38 = HEAPF32[$2 + 8 >> 2];
      $29 = $38 < Math_fround(.04100000113248825);
      if (!$29) {
       $2 = 16;
       $27 = $37;
       $39 = $36;
       $1 = $38;
       $4 = $45;
       $8 = $44;
       if (!$29) {
        $1 = Math_fround(Math_fround(1.0) / $1);
        $27 = Math_fround($32 * $1);
        $39 = Math_fround($40 - Math_fround($27 * $36));
        $27 = Math_fround(Math_fround($27 * $37) + $11);
        $2 = ($39 < Math_fround(0.0) ? 4 : ($16 < $39) << 3) | ($27 < Math_fround(0.0) ? 1 : ($9 < $27) << 1);
        $8 = Math_fround($8 * $1);
        $4 = Math_fround($4 * $1);
       }
       $5 = ($13 + 112 | 0) + Math_imul($7, 36) | 0;
       HEAP32[$5 + 32 >> 2] = $2;
       HEAPF32[$5 + 28 >> 2] = $8;
       HEAPF32[$5 + 24 >> 2] = $4;
       HEAPF32[$5 + 20 >> 2] = $3;
       HEAPF32[$5 + 16 >> 2] = $10;
       HEAPF32[$5 + 12 >> 2] = $6;
       HEAPF32[$5 + 8 >> 2] = $1;
       HEAPF32[$5 + 4 >> 2] = $39;
       HEAPF32[$5 >> 2] = $27;
       $7 = $7 + 1 | 0;
      }
      if (!($29 ^ $19 >= Math_fround(.04100000113248825))) {
       $2 = ($13 + 112 | 0) + Math_imul($7, 36) | 0;
       HEAP32[$2 + 8 >> 2] = 1103306552;
       $1 = Math_fround(Math_fround(Math_fround(.04100000113248825) - $38) / Math_fround($19 - $38));
       HEAPF32[$2 + 20 >> 2] = Math_fround(Math_fround($21 - $3) * $1) + $3;
       HEAPF32[$2 + 16 >> 2] = Math_fround(Math_fround($33 - $10) * $1) + $10;
       HEAPF32[$2 + 12 >> 2] = Math_fround(Math_fround($34 - $6) * $1) + $6;
       HEAPF32[$2 + 28 >> 2] = Math_fround(Math_fround(Math_fround($18 - $44) * $1) + $44) * Math_fround(24.390243530273438);
       HEAPF32[$2 + 24 >> 2] = Math_fround(Math_fround(Math_fround($14 - $45) * $1) + $45) * Math_fround(24.390243530273438);
       $4 = Math_fround($40 + Math_fround($15 * Math_fround(Math_fround($1 * Math_fround($36 - $30)) - $36)));
       HEAPF32[$2 + 4 >> 2] = $4;
       $1 = Math_fround(Math_fround($15 * Math_fround(Math_fround($1 * Math_fround($31 - $37)) + $37)) + $11);
       HEAPF32[$2 >> 2] = $1;
       HEAP32[$2 + 32 >> 2] = ($4 < Math_fround(0.0) ? 4 : ($4 > $16) << 3) | ($1 < Math_fround(0.0) ? 1 : ($1 > $9) << 1);
       $7 = $7 + 1 | 0;
      }
      $25 = $25 + 1 | 0;
      $12 = $12 + 36 | 0;
      if (($12 | 0) != 108) {
       continue
      }
      break;
     };
     if (($7 | 0) <= 2) {
      break block34
     }
     $2 = $13 + 112 | 0;
     triangle_28Proj_20const__2c_20Proj_20const__2c_20Proj_20const__2c_20int_29($2, $55, $35, $42);
     if (($7 | 0) != 4) {
      break block34
     }
     triangle_28Proj_20const__2c_20Proj_20const__2c_20Proj_20const__2c_20int_29($2, $35, $41, $42);
    }
    $20 = $20 + 1 | 0;
    if (($20 | 0) < HEAP32[$0 + 4 >> 2]) {
     continue
    }
    break;
   };
  }
  __stack_pointer = $13 + 256 | 0;
 }
 
 function softGlow_28V_2c_20float_2c_20V_2c_20float_29($0, $1, $2, $3) {
  var $4 = Math_fround(0), $5 = Math_fround(0), $6 = Math_fround(0), $7 = Math_fround(0), $8 = Math_fround(0), $9 = 0, $10 = 0, $11 = 0, $12 = 0, $13 = 0, $14 = 0, $15 = Math_fround(0), $16 = Math_fround(0), $17 = 0, $18 = 0, $19 = 0, $20 = 0, $21 = 0, $22 = Math_fround(0), $23 = Math_fround(0);
  block : {
   $5 = Math_fround(HEAPF32[$0 + 4 >> 2] - HEAPF32[6730235]);
   $6 = Math_fround(HEAPF32[$0 >> 2] - HEAPF32[6730234]);
   $4 = Math_fround(HEAPF32[$0 + 8 >> 2] - HEAPF32[6730236]);
   $7 = Math_fround(Math_fround(Math_fround(HEAPF32[7450242] * $5) + Math_fround(HEAPF32[7450241] * $6)) + Math_fround(HEAPF32[7450243] * $4));
   if ($7 < Math_fround(.27000001072883606)) {
    break block
   }
   $15 = Math_fround(Math_fround(Math_fround(HEAPF32[7450247] * $5) + Math_fround(HEAPF32[7450246] * $6)) + Math_fround(HEAPF32[7450248] * $4));
   $5 = HEAPF32[7450250];
   $16 = Math_fround(HEAPF32[7450251] - Math_fround(Math_fround($15 * $5) / $7));
   $1 = Math_fround(Math_fround($5 * $1) / $7);
   $3 = Math_fround($1 * $3);
   $8 = Math_fround(Math_min(Math_fround(HEAP32[6730230]), Math_fround($16 + $3)));
   block2 : {
    if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
     $17 = ~~$8;
     break block2;
    }
    $17 = -2147483648;
   }
   $8 = Math_fround(Math_max(Math_fround($16 - $3), Math_fround(0.0)));
   block4 : {
    if (Math_fround(Math_abs($8)) < Math_fround(2147483648.0)) {
     $0 = ~~$8;
     break block4;
    }
    $0 = -2147483648;
   }
   $9 = $0;
   $0 = HEAP32[6730229];
   $6 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[7450244] * $6) + Math_fround(HEAPF32[7450245] * $4)) * $5) / $7) + HEAPF32[7450249]);
   $4 = Math_fround(Math_min(Math_fround($0 | 0), Math_fround($6 + $1)));
   block6 : {
    if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
     $18 = ~~$4;
     break block6;
    }
    $18 = -2147483648;
   }
   $11 = ($9 | 0) >= ($17 | 0);
   $4 = Math_fround(Math_max(Math_fround($6 - $1), Math_fround(0.0)));
   block8 : {
    if (Math_fround(Math_abs($4)) < Math_fround(2147483648.0)) {
     $13 = ~~$4;
     break block8;
    }
    $13 = -2147483648;
   }
   if ($11) {
    break block
   }
   $21 = $0 << 2;
   $4 = Math_fround(Math_fround(1.0) / $1);
   $5 = Math_fround(Math_fround(1.0) / $3);
   $7 = Math_fround($7 + Math_fround(-.16500000655651093));
   $0 = Math_imul($0, $9) + $13 << 2;
   $11 = $0 + HEAP32[6730231] | 0;
   $19 = $0 + HEAP32[6730232] | 0;
   $8 = HEAPF32[$2 + 8 >> 2];
   $22 = HEAPF32[$2 + 4 >> 2];
   $23 = HEAPF32[$2 >> 2];
   while (1) {
    if (($13 | 0) < ($18 | 0)) {
     $1 = Math_fround(Math_fround(Math_fround($9 | 0) - $16) * $5);
     $15 = Math_fround($1 * $1);
     $0 = $11;
     $2 = $19;
     $14 = $13;
     while (1) {
      block10 : {
       if (Math_fround(HEAPF32[$0 >> 2] * $7) > Math_fround(1.0)) {
        break block10
       }
       $1 = Math_fround(Math_fround(Math_fround($14 | 0) - $6) * $4);
       $1 = Math_fround(Math_fround($1 * $1) + $15);
       if ($1 >= Math_fround(1.0)) {
        break block10
       }
       $1 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround($1 * Math_fround(6.0)) + Math_fround(1.0)));
       $1 = Math_fround(Math_fround($1 * $1) + Math_fround(-.020409999415278435));
       $20 = HEAP32[$2 >> 2];
       $3 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($22 * $1) + Math_fround(($20 >>> 8 & 255) >>> 0)), Math_fround(0.0))), Math_fround(255.0)));
       block12 : {
        if ($3 < Math_fround(4294967296.0) & $3 >= Math_fround(0.0)) {
         $10 = ~~$3 >>> 0;
         break block12;
        }
        $10 = 0;
       }
       $10 = $10 << 8;
       $3 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($23 * $1) + Math_fround(($20 & 255) >>> 0)), Math_fround(0.0))), Math_fround(255.0)));
       block14 : {
        if ($3 < Math_fround(4294967296.0) & $3 >= Math_fround(0.0)) {
         $12 = ~~$3 >>> 0;
         break block14;
        }
        $12 = 0;
       }
       $10 = $12 | $10;
       $1 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($8 * $1) + Math_fround(($20 >>> 16 & 255) >>> 0)), Math_fround(0.0))), Math_fround(255.0)));
       block16 : {
        if ($1 < Math_fround(4294967296.0) & $1 >= Math_fround(0.0)) {
         $12 = ~~$1 >>> 0;
         break block16;
        }
        $12 = 0;
       }
       HEAP32[$2 >> 2] = $10 | $12 << 16 | -16777216;
      }
      $0 = $0 + 4 | 0;
      $2 = $2 + 4 | 0;
      $14 = $14 + 1 | 0;
      if (($14 | 0) != ($18 | 0)) {
       continue
      }
      break;
     };
    }
    $11 = $11 + $21 | 0;
    $19 = $19 + $21 | 0;
    $9 = $9 + 1 | 0;
    if (($9 | 0) != ($17 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function frame() {
  return 29801040;
 }
 
 function render($0, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) {
  $0 = $0 | 0;
  $1 = $1 | 0;
  $2 = Math_fround($2);
  $3 = Math_fround($3);
  $4 = Math_fround($4);
  $5 = Math_fround($5);
  $6 = Math_fround($6);
  $7 = Math_fround($7);
  $8 = Math_fround($8);
  $9 = Math_fround($9);
  $10 = Math_fround($10);
  $11 = Math_fround($11);
  $12 = Math_fround($12);
  $13 = $13 | 0;
  $14 = Math_fround($14);
  $15 = Math_fround($15);
  var $16 = 0, $17 = 0, $18 = 0, $19 = 0, $20 = 0, $21 = 0, $22 = 0, $23 = 0, $24 = 0, $25 = Math_fround(0), $26 = Math_fround(0), $27 = Math_fround(0), $28 = Math_fround(0), $29 = Math_fround(0), $30 = Math_fround(0), $31 = Math_fround(0), $32 = Math_fround(0), $33 = Math_fround(0), $34 = 0, $35 = 0;
  $16 = __stack_pointer - 432 | 0;
  __stack_pointer = $16;
  HEAPF32[6730235] = $4;
  HEAPF32[6730234] = $3;
  HEAPF32[6730236] = $5;
  HEAPF32[7450244] = $7;
  HEAPF32[7450245] = $6;
  HEAPF32[7450247] = $9;
  HEAPF32[7450250] = $2;
  HEAP32[6730229] = $0;
  HEAP32[6730230] = $1;
  HEAPF32[7450252] = $10;
  HEAPF32[7450253] = $11;
  HEAPF32[7450240] = $12;
  $27 = Math_fround($9 * $6);
  HEAPF32[7450241] = $27;
  HEAPF32[7450242] = -$8;
  $28 = Math_fround($8 * $6);
  HEAPF32[7450246] = $28;
  $25 = Math_fround(-$7);
  $29 = Math_fround($25 * $9);
  HEAPF32[7450243] = $29;
  $25 = Math_fround($25 * $8);
  HEAPF32[7450248] = $25;
  $30 = Math_fround(Math_fround(Math_fround($0 | 0) * Math_fround(.5)) + $14);
  HEAPF32[7450249] = $30;
  $26 = Math_fround($1 | 0);
  $15 = Math_fround(Math_fround($26 * Math_fround(.5)) + $15);
  HEAPF32[7450251] = $15;
  $12 = Math_fround(Math_fround(Math_fround($12 * Math_fround(.5799999833106995)) + Math_fround(.41999998688697815)) * $11);
  HEAPF32[7450254] = $12;
  HEAP8[26920932] = ($13 | 0) != 0;
  HEAP32[6730232] = 29801040;
  $20 = Math_imul($0, $1);
  $19 = $20 << 2;
  $24 = $19 + 29801040 | 0;
  HEAP32[6730231] = $24;
  $14 = Math_fround(Math_fround(Math_fround($10 * Math_fround(-.07699999958276749)) * $12) + Math_fround(1.0));
  HEAPF32[7450255] = Math_fround(Math_fround(Math_fround(Math_fround($10 * Math_fround(.2582300007343292)) + Math_fround(.0860000029206276)) + Math_fround($11 * Math_fround(.05700000002980232))) + Math_fround($12 * Math_fround(.1496400088071823))) * $14;
  HEAPF32[7450256] = Math_fround(Math_fround(Math_fround(Math_fround($10 * Math_fround(.24204599857330322)) + Math_fround(.12700000405311584)) + Math_fround($11 * Math_fround(.052000001072883606))) + Math_fround($12 * Math_fround(.16684001684188843))) * $14;
  HEAPF32[7450257] = Math_fround(Math_fround(Math_fround(Math_fround($10 * Math_fround(.21658001840114594)) + Math_fround(.20200000703334808)) + Math_fround($11 * Math_fround(.04100000113248825))) + Math_fround($12 * Math_fround(.19092001020908356))) * $14;
  block4 : {
   block6 : {
    block3 : {
     if ($20) {
      $21 = $19 & 4;
      if ($19 - 1 >>> 0 >= 7) {
       $23 = $19 & -8;
       while (1) {
        $18 = $17 + $24 | 0;
        HEAP8[$18 | 0] = 0;
        HEAP8[$18 + 1 | 0] = 0;
        HEAP8[$18 + 2 | 0] = 0;
        HEAP8[$18 + 3 | 0] = 0;
        HEAP8[$18 + 4 | 0] = 0;
        HEAP8[$18 + 5 | 0] = 0;
        HEAP8[$18 + 6 | 0] = 0;
        HEAP8[$18 + 7 | 0] = 0;
        $17 = $17 + 8 | 0;
        if (($23 | 0) != ($17 | 0)) {
         continue
        }
        break;
       };
      }
      if ($21) {
       $17 = ($17 + $19 | 0) + 29801040 | 0;
       while (1) {
        HEAP8[$17 | 0] = 0;
        $17 = $17 + 1 | 0;
        $21 = $21 - 1 | 0;
        if ($21) {
         continue
        }
        break;
       };
      }
      if ($13) {
       break block3
      }
      if (($20 | 0) <= 0) {
       break block4
      }
      $21 = $20 & 7;
      $19 = 0;
      if ($20 >>> 0 >= 8) {
       $0 = $20 & 2147483640;
       $17 = 29801040;
       while (1) {
        HEAP32[$17 >> 2] = -14340289;
        HEAP32[$17 + 4 >> 2] = -14340289;
        $1 = $17 + 24 | 0;
        HEAP32[$1 >> 2] = -14340289;
        HEAP32[$1 + 4 >> 2] = -14340289;
        $1 = $17 + 16 | 0;
        HEAP32[$1 >> 2] = -14340289;
        HEAP32[$1 + 4 >> 2] = -14340289;
        $1 = $17 + 8 | 0;
        HEAP32[$1 >> 2] = -14340289;
        HEAP32[$1 + 4 >> 2] = -14340289;
        $17 = $17 + 32 | 0;
        $19 = $19 + 8 | 0;
        if (($0 | 0) != ($19 | 0)) {
         continue
        }
        break;
       };
      }
      if (!$21) {
       break block4
      }
      $17 = ($19 << 2) + 29801040 | 0;
      while (1) {
       HEAP32[$17 >> 2] = -14340289;
       $17 = $17 + 4 | 0;
       $21 = $21 - 1 | 0;
       if ($21) {
        continue
       }
       break;
      };
      break block4;
     }
     if (!$13) {
      break block4
     }
     if (($1 | 0) > 0) {
      break block6
     }
     break block4;
    }
    if (($1 | 0) <= 0) {
     break block4
    }
   }
   $20 = $0 << 2;
   $11 = Math_fround(Math_fround(1.0) / $26);
   $2 = Math_fround(Math_fround(1.0) / $2);
   $12 = Math_fround($5 + Math_fround(-.09000000357627869));
   $14 = Math_fround($3 + Math_fround(-.05999999865889549));
   $26 = Math_fround(Math_fround(-.11500000208616257) - $4);
   $13 = 0;
   $18 = 29801040;
   $24 = ($0 | 0) <= 0;
   while (1) {
    if (!$24) {
     $3 = Math_fround($13 | 0);
     $31 = Math_fround(Math_fround(Math_fround($3 * Math_fround(-.054999999701976776)) * $11) + Math_fround(.9800000190734863));
     $3 = Math_fround(Math_fround($15 - $3) * $2);
     $32 = Math_fround(Math_fround($3 * $25) + $29);
     $33 = Math_fround(Math_fround($3 * $28) + $27);
     $3 = Math_fround($26 / Math_fround(Math_min(Math_fround(Math_fround($3 * $9) - $8), Math_fround(-.009999999776482582))));
     $17 = 0;
     $21 = $18;
     while (1) {
      $4 = Math_fround(Math_fround(Math_fround($17 | 0) - $30) * $2);
      $5 = Math_fround(Math_max(Math_fround(Math_fround(Math_abs(Math_fround($14 + Math_fround(Math_fround($33 + Math_fround($4 * $7)) * $3)))) + Math_fround(-3.0399999618530273)), Math_fround(0.0)));
      $4 = Math_fround(Math_max(Math_fround(Math_fround(Math_abs(Math_fround($12 + Math_fround(Math_fround($32 + Math_fround($4 * $6)) * $3)))) + Math_fround(-5.039999961853027)), Math_fround(0.0)));
      $4 = Math_fround(Math_fround($5 * $5) + Math_fround($4 * $4));
      $5 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround($4 * Math_fround(57.5)) + Math_fround(1.0)));
      $4 = Math_fround(Math_fround(1.0) / Math_fround(Math_fround($4 * Math_fround(4.0)) + Math_fround(1.0)));
      $4 = Math_fround(Math_fround($31 + Math_fround(Math_fround($5 * $5) * Math_fround(-.27000001072883606))) + Math_fround(Math_fround($4 * $4) * Math_fround(-.20999999344348907)));
      $5 = Math_fround(Math_min(Math_fround(Math_max(Math_fround($4 * Math_fround(248.0)), Math_fround(0.0))), Math_fround(255.0)));
      block9 : {
       if ($5 < Math_fround(4294967296.0) & $5 >= Math_fround(0.0)) {
        $23 = ~~$5 >>> 0;
        break block9;
       }
       $23 = 0;
      }
      $23 = $23 << 8;
      $5 = Math_fround(Math_min(Math_fround(Math_max(Math_fround($4 * Math_fround(244.0)), Math_fround(0.0))), Math_fround(255.0)));
      block11 : {
       if ($5 < Math_fround(4294967296.0) & $5 >= Math_fround(0.0)) {
        $22 = ~~$5 >>> 0;
        break block11;
       }
       $22 = 0;
      }
      $23 = $22 | $23;
      $4 = Math_fround(Math_min(Math_fround(Math_max(Math_fround($4 * Math_fround(252.0)), Math_fround(0.0))), Math_fround(255.0)));
      block13 : {
       if ($4 < Math_fround(4294967296.0) & $4 >= Math_fround(0.0)) {
        $22 = ~~$4 >>> 0;
        break block13;
       }
       $22 = 0;
      }
      HEAP32[$21 >> 2] = $23 | $22 << 16 | -16777216;
      $21 = $21 + 4 | 0;
      $17 = $17 + 1 | 0;
      if (($17 | 0) != ($0 | 0)) {
       continue
      }
      break;
     };
    }
    $18 = $18 + $20 | 0;
    $13 = $13 + 1 | 0;
    if (($13 | 0) != ($1 | 0)) {
     continue
    }
    break;
   };
  }
  drawModel_28Model_20const__29(9080584);
  drawModel_28Model_20const__29(6040576);
  $17 = HEAPU8[26920932];
  block14 : {
   if ($17) {
    break block14
   }
   if (HEAPF32[7450252] <= Math_fround(.009999999776482582)) {
    break block14
   }
   $3 = Math_fround($10 * Math_fround(61.0));
   $4 = Math_fround($10 * Math_fround(73.0));
   $5 = Math_fround($10 * Math_fround(80.0));
   $6 = Math_fround($10 * Math_fround(41.0));
   $7 = Math_fround($10 * Math_fround(49.0));
   $8 = Math_fround($10 * Math_fround(53.0));
   $0 = -2;
   while (1) {
    $17 = $16 + 416 | 0;
    HEAPF32[$17 >> 2] = $6;
    $1 = $16 + 428 | 0;
    $2 = Math_fround(Math_fround(Math_fround($0 | 0) * Math_fround(2.1700000762939453)) + Math_fround(.054999999701976776));
    HEAPF32[$1 >> 2] = $2;
    $18 = $16 + 328 | 0;
    HEAP32[$18 + 8 >> 2] = HEAP32[$17 >> 2];
    $21 = $16 + 344 | 0;
    HEAP32[$21 + 8 >> 2] = HEAP32[$1 >> 2];
    HEAPF32[$16 + 412 >> 2] = $7;
    HEAPF32[$16 + 408 >> 2] = $8;
    HEAP32[$16 + 420 >> 2] = -1072676471;
    HEAP32[$16 + 424 >> 2] = 1077025964;
    HEAP32[$16 + 344 >> 2] = -1072676471;
    HEAP32[$16 + 348 >> 2] = 1077025964;
    $13 = HEAP32[$16 + 412 >> 2];
    HEAP32[$16 + 328 >> 2] = HEAP32[$16 + 408 >> 2];
    HEAP32[$16 + 332 >> 2] = $13;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($21, Math_fround(.5899999737739563), $18, Math_fround(.6100000143051147));
    $13 = $16 + 404 | 0;
    HEAPF32[$13 >> 2] = $2;
    $21 = $16 + 392 | 0;
    HEAPF32[$21 >> 2] = $3;
    $19 = $16 + 312 | 0;
    HEAP32[$19 + 8 >> 2] = HEAP32[$13 >> 2];
    $20 = $16 + 296 | 0;
    HEAP32[$20 + 8 >> 2] = HEAP32[$21 >> 2];
    HEAPF32[$16 + 388 >> 2] = $4;
    HEAPF32[$16 + 384 >> 2] = $5;
    HEAP32[$16 + 396 >> 2] = -1072676471;
    HEAP32[$16 + 400 >> 2] = 1077013381;
    HEAP32[$16 + 312 >> 2] = -1072676471;
    HEAP32[$16 + 316 >> 2] = 1077013381;
    $18 = HEAP32[$16 + 388 >> 2];
    HEAP32[$16 + 296 >> 2] = HEAP32[$16 + 384 >> 2];
    HEAP32[$16 + 300 >> 2] = $18;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($19, Math_fround(.49000000953674316), $20, Math_fround(.13099999725818634));
    HEAPF32[$1 >> 2] = $2;
    $19 = $16 + 264 | 0;
    HEAP32[$19 + 8 >> 2] = HEAP32[$17 >> 2];
    $20 = $16 + 280 | 0;
    HEAP32[$20 + 8 >> 2] = HEAP32[$1 >> 2];
    HEAP32[$16 + 420 >> 2] = -1081065079;
    HEAPF32[$16 + 412 >> 2] = $7;
    $18 = HEAP32[$16 + 424 >> 2];
    HEAP32[$16 + 280 >> 2] = HEAP32[$16 + 420 >> 2];
    HEAP32[$16 + 284 >> 2] = $18;
    $18 = HEAP32[$16 + 412 >> 2];
    HEAP32[$16 + 264 >> 2] = HEAP32[$16 + 408 >> 2];
    HEAP32[$16 + 268 >> 2] = $18;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($20, Math_fround(.5899999737739563), $19, Math_fround(.6100000143051147));
    HEAPF32[$13 >> 2] = $2;
    $19 = $16 + 232 | 0;
    HEAP32[$19 + 8 >> 2] = HEAP32[$21 >> 2];
    $20 = $16 + 248 | 0;
    HEAP32[$20 + 8 >> 2] = HEAP32[$13 >> 2];
    HEAP32[$16 + 396 >> 2] = -1081065079;
    HEAPF32[$16 + 388 >> 2] = $4;
    $18 = HEAP32[$16 + 400 >> 2];
    HEAP32[$16 + 248 >> 2] = HEAP32[$16 + 396 >> 2];
    HEAP32[$16 + 252 >> 2] = $18;
    $18 = HEAP32[$16 + 388 >> 2];
    HEAP32[$16 + 232 >> 2] = HEAP32[$16 + 384 >> 2];
    HEAP32[$16 + 236 >> 2] = $18;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($20, Math_fround(.49000000953674316), $19, Math_fround(.13099999725818634));
    HEAPF32[$1 >> 2] = $2;
    HEAPF32[$17 >> 2] = $6;
    $19 = $16 + 216 | 0;
    HEAP32[$19 + 8 >> 2] = HEAP32[$1 >> 2];
    $20 = $16 + 200 | 0;
    HEAP32[$20 + 8 >> 2] = HEAP32[$17 >> 2];
    HEAPF32[$16 + 408 >> 2] = $8;
    HEAP32[$16 + 420 >> 2] = 0;
    HEAP32[$16 + 424 >> 2] = 1077025964;
    HEAP32[$16 + 216 >> 2] = 0;
    HEAP32[$16 + 220 >> 2] = 1077025964;
    $18 = HEAP32[$16 + 412 >> 2];
    HEAP32[$16 + 200 >> 2] = HEAP32[$16 + 408 >> 2];
    HEAP32[$16 + 204 >> 2] = $18;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($19, Math_fround(.5899999737739563), $20, Math_fround(.6100000143051147));
    HEAPF32[$13 >> 2] = $2;
    HEAPF32[$21 >> 2] = $3;
    $19 = $16 + 184 | 0;
    HEAP32[$19 + 8 >> 2] = HEAP32[$13 >> 2];
    $20 = $16 + 168 | 0;
    HEAP32[$20 + 8 >> 2] = HEAP32[$21 >> 2];
    HEAPF32[$16 + 384 >> 2] = $5;
    HEAP32[$16 + 396 >> 2] = 0;
    HEAP32[$16 + 400 >> 2] = 1077013381;
    HEAP32[$16 + 184 >> 2] = 0;
    HEAP32[$16 + 188 >> 2] = 1077013381;
    $18 = HEAP32[$16 + 388 >> 2];
    HEAP32[$16 + 168 >> 2] = HEAP32[$16 + 384 >> 2];
    HEAP32[$16 + 172 >> 2] = $18;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($19, Math_fround(.49000000953674316), $20, Math_fround(.13099999725818634));
    HEAPF32[$1 >> 2] = $2;
    $19 = $16 + 136 | 0;
    HEAP32[$19 + 8 >> 2] = HEAP32[$17 >> 2];
    $20 = $16 + 152 | 0;
    HEAP32[$20 + 8 >> 2] = HEAP32[$1 >> 2];
    HEAP32[$16 + 420 >> 2] = 1066418569;
    HEAPF32[$16 + 412 >> 2] = $7;
    $18 = HEAP32[$16 + 424 >> 2];
    HEAP32[$16 + 152 >> 2] = HEAP32[$16 + 420 >> 2];
    HEAP32[$16 + 156 >> 2] = $18;
    $18 = HEAP32[$16 + 412 >> 2];
    HEAP32[$16 + 136 >> 2] = HEAP32[$16 + 408 >> 2];
    HEAP32[$16 + 140 >> 2] = $18;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($20, Math_fround(.5899999737739563), $19, Math_fround(.6100000143051147));
    HEAPF32[$13 >> 2] = $2;
    $19 = $16 + 104 | 0;
    HEAP32[$19 + 8 >> 2] = HEAP32[$21 >> 2];
    $20 = $16 + 120 | 0;
    HEAP32[$20 + 8 >> 2] = HEAP32[$13 >> 2];
    HEAP32[$16 + 396 >> 2] = 1066418569;
    HEAPF32[$16 + 388 >> 2] = $4;
    $18 = HEAP32[$16 + 400 >> 2];
    HEAP32[$16 + 120 >> 2] = HEAP32[$16 + 396 >> 2];
    HEAP32[$16 + 124 >> 2] = $18;
    $18 = HEAP32[$16 + 388 >> 2];
    HEAP32[$16 + 104 >> 2] = HEAP32[$16 + 384 >> 2];
    HEAP32[$16 + 108 >> 2] = $18;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($20, Math_fround(.49000000953674316), $19, Math_fround(.13099999725818634));
    HEAPF32[$1 >> 2] = $2;
    HEAPF32[$17 >> 2] = $6;
    $18 = $16 + 88 | 0;
    HEAP32[$18 + 8 >> 2] = HEAP32[$1 >> 2];
    $19 = $16 + 72 | 0;
    HEAP32[$19 + 8 >> 2] = HEAP32[$17 >> 2];
    HEAPF32[$16 + 408 >> 2] = $8;
    HEAP32[$16 + 420 >> 2] = 1074807177;
    HEAP32[$16 + 424 >> 2] = 1077025964;
    HEAP32[$16 + 88 >> 2] = 1074807177;
    HEAP32[$16 + 92 >> 2] = 1077025964;
    $1 = HEAP32[$16 + 412 >> 2];
    HEAP32[$16 + 72 >> 2] = HEAP32[$16 + 408 >> 2];
    HEAP32[$16 + 76 >> 2] = $1;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($18, Math_fround(.5899999737739563), $19, Math_fround(.6100000143051147));
    HEAPF32[$13 >> 2] = $2;
    HEAPF32[$21 >> 2] = $3;
    $17 = $16 + 56 | 0;
    HEAP32[$17 + 8 >> 2] = HEAP32[$13 >> 2];
    $13 = $16 + 40 | 0;
    HEAP32[$13 + 8 >> 2] = HEAP32[$21 >> 2];
    HEAPF32[$16 + 384 >> 2] = $5;
    HEAP32[$16 + 396 >> 2] = 1074807177;
    HEAP32[$16 + 400 >> 2] = 1077013381;
    HEAP32[$16 + 56 >> 2] = 1074807177;
    HEAP32[$16 + 60 >> 2] = 1077013381;
    $1 = HEAP32[$16 + 388 >> 2];
    HEAP32[$16 + 40 >> 2] = HEAP32[$16 + 384 >> 2];
    HEAP32[$16 + 44 >> 2] = $1;
    softGlow_28V_2c_20float_2c_20V_2c_20float_29($17, Math_fround(.49000000953674316), $13, Math_fround(.13099999725818634));
    $0 = $0 + 1 | 0;
    if (($0 | 0) != 3) {
     continue
    }
    break;
   };
   $17 = HEAPU8[26920932];
  }
  if (!($17 & 255)) {
   $0 = $16 + 368 | 0;
   $2 = Math_fround(Math_fround(HEAPF32[7450252] * Math_fround(-.550000011920929)) + Math_fround(1.0));
   HEAPF32[$0 >> 2] = $2 * Math_fround(29.0);
   HEAP32[$16 + 380 >> 2] = -1063738409;
   $1 = $16 + 24 | 0;
   HEAP32[$1 + 8 >> 2] = -1063738409;
   $13 = $16 + 8 | 0;
   HEAP32[$13 + 8 >> 2] = HEAP32[$0 >> 2];
   HEAPF32[$16 + 364 >> 2] = $2 * Math_fround(16.0);
   HEAPF32[$16 + 360 >> 2] = $2 * Math_fround(8.0);
   HEAP32[$16 + 372 >> 2] = 1065520988;
   HEAP32[$16 + 376 >> 2] = 1071149744;
   HEAP32[$16 + 24 >> 2] = 1065520988;
   HEAP32[$16 + 28 >> 2] = 1071149744;
   $0 = HEAP32[$16 + 364 >> 2];
   HEAP32[$16 + 8 >> 2] = HEAP32[$16 + 360 >> 2];
   HEAP32[$16 + 12 >> 2] = $0;
   softGlow_28V_2c_20float_2c_20V_2c_20float_29($1, Math_fround(1.5099999904632568), $13, Math_fround(.7260000109672546));
  }
  $13 = 0;
  $20 = HEAP32[6730230];
  if (($20 | 0) > 0) {
   $18 = HEAP32[6730229];
   $24 = $18 << 2;
   $4 = HEAPF32[7450249];
   $5 = Math_fround(Math_fround(1.0) / $4);
   $6 = HEAPF32[7450251];
   $7 = Math_fround(Math_fround(1.0) / $6);
   $1 = 29801040;
   $23 = ($18 | 0) <= 0;
   $34 = HEAPU8[26920932];
   while (1) {
    if (!$23) {
     $2 = Math_fround(Math_fround(Math_fround($13 | 0) - $6) * $7);
     $8 = Math_fround($2 * $2);
     $35 = Math_imul($13, -2062189835);
     $21 = 0;
     $17 = $1;
     $19 = 0;
     while (1) {
      $0 = HEAP32[$17 >> 2];
      $22 = $0 & 255;
      $2 = Math_fround(($0 >>> 8 & 255) >>> 0);
      $11 = Math_fround(1.0);
      $9 = Math_fround($22 >>> 0);
      $10 = Math_fround(($0 >>> 16 & 255) >>> 0);
      if (!$34) {
       $3 = Math_fround(Math_fround(Math_fround($19 | 0) - $4) * $5);
       $3 = Math_fround(Math_fround($3 * $3) + $8);
       $11 = Math_fround(Math_fround(Math_fround(Math_fround($3 * Math_fround(-.017999999225139618)) + Math_fround(-.06199999898672104)) * $3) + Math_fround(1.0440000295639038));
      }
      $3 = Math_fround($11 * Math_fround(Math_fround($2 * Math_fround(1.055999994277954)) + Math_fround(-5.711997985839844)));
      $0 = $21 ^ $35;
      $2 = Math_fround(Math_fround(Math_fround(Math_imul($0 >>> 14 ^ $0, -1105070885) >>> 8 >>> 0) * Math_fround(1.8477439311936905e-07)) + Math_fround(-1.0099999904632568));
      $3 = Math_fround(Math_min(Math_fround(Math_max(Math_fround($3 + $2), Math_fround(0.0))), Math_fround(255.0)));
      block20 : {
       if ($3 < Math_fround(4294967296.0) & $3 >= Math_fround(0.0)) {
        $0 = ~~$3 >>> 0;
        break block20;
       }
       $0 = 0;
      }
      $22 = $0 << 8;
      $3 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($11 * Math_fround(Math_fround($9 * Math_fround(1.055999994277954)) + Math_fround(-5.711997985839844))) + $2), Math_fround(0.0))), Math_fround(255.0)));
      block22 : {
       if ($3 < Math_fround(4294967296.0) & $3 >= Math_fround(0.0)) {
        $0 = ~~$3 >>> 0;
        break block22;
       }
       $0 = 0;
      }
      $22 = $0 | $22;
      $2 = Math_fround(Math_min(Math_fround(Math_max(Math_fround(Math_fround($11 * Math_fround(Math_fround($10 * Math_fround(1.055999994277954)) + Math_fround(-5.711997985839844))) + $2), Math_fround(0.0))), Math_fround(255.0)));
      block24 : {
       if ($2 < Math_fround(4294967296.0) & $2 >= Math_fround(0.0)) {
        $0 = ~~$2 >>> 0;
        break block24;
       }
       $0 = 0;
      }
      HEAP32[$17 >> 2] = $22 | $0 << 16 | -16777216;
      $17 = $17 + 4 | 0;
      $21 = $21 + 1663821211 | 0;
      $19 = $19 + 1 | 0;
      if (($18 | 0) != ($19 | 0)) {
       continue
      }
      break;
     };
    }
    $1 = $1 + $24 | 0;
    $13 = $13 + 1 | 0;
    if (($20 | 0) != ($13 | 0)) {
     continue
    }
    break;
   };
  }
  __stack_pointer = $16 + 432 | 0;
 }
 
 function __wasm_memory_size() {
  return buffer.byteLength / 65536 | 0;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages < newPages) && (newPages < 65536)) {
   var newBuffer = new ArrayBuffer(Math_imul(newPages, 65536));
   var newHEAP8 = new Int8Array(newBuffer);
   newHEAP8.set(HEAP8);
   HEAP8 = new Int8Array(newBuffer);
   HEAP16 = new Int16Array(newBuffer);
   HEAP32 = new Int32Array(newBuffer);
   HEAPU8 = new Uint8Array(newBuffer);
   HEAPU16 = new Uint16Array(newBuffer);
   HEAPU32 = new Uint32Array(newBuffer);
   HEAPF32 = new Float32Array(newBuffer);
   HEAPF64 = new Float64Array(newBuffer);
   buffer = newBuffer;
  }
  return oldPages;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "input": input, 
  "lighting": lighting, 
  "loadModel": loadModel, 
  "texture": texture, 
  "mips": mips, 
  "frame": frame, 
  "render": render
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var input = retasmFunc.input;
export var lighting = retasmFunc.lighting;
export var loadModel = retasmFunc.loadModel;
export var texture = retasmFunc.texture;
export var mips = retasmFunc.mips;
export var frame = retasmFunc.frame;
export var render = retasmFunc.render;
