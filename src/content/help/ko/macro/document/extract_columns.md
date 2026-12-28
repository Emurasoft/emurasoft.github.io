# ExtractColumns 메서드 (Document 개체)

CSV 문서의 지정한 열을 추출하여 새 문서를 만듭니다.

### \[JavaScript\]

```javascript
document.ExtractColumns( strColumns );
```

### \[VBScript\]

```vbscript
document.ExtractColumns strColumns
```

## 매개 변수

`strColumns`

출력 문서에 포함할 열을 선택하는 문자열을 지정합니다. 이 값은 쉼표로 구분된 열의 조합입니다. 각 열은 열의 첫 줄이나 콜론(:) 뒤에 열의 인덱스를 붙인 형식으로 지정할 수 있습니다. 예를 들어 ":1,:3"은 활성 문서의 첫 번째 열과 세 번째 열을 출력하고, "first\_name,last\_name"은 첫 줄이 "first\_name" 또는 "last\_name"과 일치하는 열을 출력합니다. 앞의 열과 연결하려면 ',' 대신 '+'를 사용하고, 비어 있지 않은 첫 번째 값을 사용하려면 '\|'를 사용합니다.

## 예시

### \[JavaScript\]

다음 예시는 열 1과 열 3을 새 문서로 추출합니다.

```javascript
document.ExtractColumns( ":1,:3" );
```

## 버전

EmEditor Professional 버전 18.4 이상에서 지원됩니다.
