# CombineHistory 속성 (Window 개체)

실행 취소/다시 실행 기록을 결합할지 여부를 반환하거나 설정합니다.

### \[JavaScript\]

```javascript
b = CombineHistory;
CombineHistory = b;
```

### \[VBScript\]

```vbscript
b = CombineHistory
CombineHistory = b
```

## 참고

매크로가 끝나면 이 속성은 false로 재설정됩니다. Window 개체가 EmEditor 창이 아니면 오류가 발생합니다.

## 예시

### \[JavaScript\]

```javascript
CombineHistory = true;
document.writeln( "ABC" );
document.writeln( "DEF" );
CombineHistory = false;
```

### \[VBScript\]

```vbscript
CombineHistory = True
document.writeln "ABC"
document.writeln "DEF"
CombineHistory = False
```

## 버전

EmEditor Professional 버전 15.5 이상에서 지원됩니다.
