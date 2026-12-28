# RearrangeColumns 메서드 (Document 개체)

CSV 열을 재배열합니다.

### \[JavaScript\]

```javascript
document.RearrangeColumns( strColumns );
```

### \[VBScript\]

```vbscript
document.RearrangeColumns strColumns
```

## 매개 변수

`strColumns`

재배열할 열의 순서를 나타내는 문자열을 지정합니다. 예를 들어 "1, 3, 5"는 결과에 원래 CSV 문서의 첫 번째, 세 번째, 다섯 번째 열이 포함됨을 나타냅니다.

## 예시

### \[JavaScript\]

다음 예시는 열 3을 첫 번째 열로 이동합니다.

```javascript
document.RearrangeColumns( "3,1,2" );
```

## 버전

EmEditor Professional 버전 22.1 이상에서 지원됩니다.
