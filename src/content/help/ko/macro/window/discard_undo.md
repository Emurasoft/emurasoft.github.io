# DiscardUndo 속성 (Window 개체)

바꾸기, 삽입 또는 삭제의 속도를 높이기 위해 EmEditor가 실행 취소 정보를 버리는지 여부를 반환하거나 설정합니다.

### \[JavaScript\]

```javascript
b = DiscardUndo;
DiscardUndo = b;
```

### \[VBScript\]

```vbscript
b = DiscardUndo
DiscardUndo = b
```

## 참고

매크로가 끝나면 이 속성은 false로 재설정됩니다. Window 개체가 EmEditor 창이 아니면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 매우 큰 파일에서 실행 취소 정보를 보관하지 않고 문자열을 바꿉니다.

```javascript
DiscardUndo = true;
document.selection.Replace( "apple", "orange", eeReplaceAll );
DiscardUndo = false;
```

## 버전

EmEditor Professional 버전 14.4 이상에서 지원됩니다.
