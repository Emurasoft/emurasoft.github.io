# EP\_SYNC\_NOW

동기화 기능이 지원되는 경우 플러그 인에 지금 동기화하도록 지시합니다.

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## 매개 변수

`hwndView`

활성 EmEditor 보기의 창 핸들입니다.

`nFlags`

이 플래그에는 다음 값의 조합을 포함할 수 있습니다. SYNC\_FLAG\_SEND와 SYNC\_FLAG\_RECEIVE는 동시에 지정할 수 없습니다.

| 값 | 의미 |
| --- | --- |
| SYNC\_FLAG\_SEND | 플러그 인은 설정을 보내야 합니다. |
| SYNC\_FLAG\_RECEIVE | 플러그 인은 설정을 받아야 합니다. |
| SYNC\_FLAG\_FORCE | SYNC\_FLAG\_RECEIVE와 함께 지정하면 설정 파일의 타임스탬프가 오래되었더라도 플러그 인은 설정을 받아야 합니다. SYNC\_FLAG\_SEND와 함께 지정하면 동기화 폴더의 설정이 더 새롭더라도 플러그 인은 설정을 보내야 합니다. |
| SYNC\_FLAG\_REFRESH\_UI | 플러그 인은 설정을 받은 후 UI를 업데이트해야 합니다. |

## 반환 값

반환 값은 무시됩니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지가 오면 클래스의 `SyncNow` 함수가 호출됩니다.

## 버전

버전 20.9 이상에서 지원됩니다.
