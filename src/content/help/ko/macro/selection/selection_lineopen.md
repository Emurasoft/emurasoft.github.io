# LineOpen 메서드 (Selection 개체)

두 줄 사이에 빈 줄을 삽입합니다.

### \[JavaScript\]

```javascript
document.selection.LineOpen( [ bAbove ] );
```

### \[VBScript\]

```vbscript
document.selection.LineOpen [ bAbove ]
```

## 매개 변수

`bAbove`

선택 사항입니다. true를 지정하면 현재 줄의 처음에 새 줄을 삽입합니다. false를 지정하면 현재 줄의 끝에 새 줄을 삽입합니다. 기본값은 false입니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 줄 위에 빈 줄을 삽입합니다.

```javascript
document.selection.LineOpen( true );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
