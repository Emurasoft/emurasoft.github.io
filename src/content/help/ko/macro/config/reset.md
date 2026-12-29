# Reset 메서드 (Config 개체)

구성의 모든 설정을 기본값으로 되돌립니다.

### \[JavaScript\]

```javascript
object.Reset( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Reset [ strName ]
```

## 매개 변수

`strName`

선택 사항입니다. 초기화할 기본 구성의 이름을 지정합니다. 생략하면 현재 이름의 기본 구성이 사용됩니다. 이름이 기본 구성 중 하나가 아니면 오류가 발생합니다.

## 참고

이 메서드는 이 개체의 설정만 초기화합니다. 설정을 적용하려면 [Save](save) 메서드를 호출하십시오.

## 예시

### \[JavaScript\]

다음 예시는 확인 메시지를 표시한 다음 현재 구성을 초기화합니다.

```javascript
cfg = document.Config;
if( confirm( "Reset the configuration " + cfg.Name + "?" ) ) {
	cfg.Reset();
	cfg.Save();
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
