# 바로 가기 키 확인 및 할당 (튜토리얼)

구성마다 고유한 바로 가기 키가 있습니다. 바로 가기 키는 키, 함께 누르고 있을 키, 명령의 번호로 이루어집니다. 명령의 번호를 찾으려면 [EmEditor 명령 실행 (튜토리얼)](tutorial_command)을 참조하십시오.

## 바로 가기 키를 할당하려면

다음 매크로는 모든 구성에서 [**모두 저장** 명령](../../cmd/file/file_save_all)에 Ctrl+Alt+S를 할당합니다.

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Keyboard.List.Add( "S".charCodeAt( 0 ), eeVirtualKey | eeCtrl | eeAlt, 4101 );
	cfg.Save();
}
```

영문자와 숫자의 가상 키 코드는 문자 코드와 같습니다. 영문자에는 대문자의 코드를 사용합니다. F1은 0x70이고 F12는 0x7B입니다.

## 키에 할당된 명령을 확인하려면

```javascript
key = "S".charCodeAt( 0 );
flags = eeVirtualKey | eeCtrl;
list = document.Config.Keyboard.List;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Key == key && list.Item( i ).Flags == flags ) {
		alert( "명령 " + list.Item( i ).Command );
	}
}
```

다른 명령에서 사용하고 있을 수 있는 키를 할당하기 전에 실행하십시오.

## 바로 가기 키를 다른 구성에 복사하려면

다음 매크로는 Text 구성에 있던 바로 가기 키를 제거하고 현재 구성의 바로 가기 키를 추가합니다.

```javascript
source = document.Config.Keyboard.List;
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	if( cfg.Name == "Text" && cfg.Name != document.ConfigName ) {
		for( j = cfg.Keyboard.List.Count; j >= 1; j-- ) {
			cfg.Keyboard.List.Remove( j );
		}
		for( j = 1; j <= source.Count; j++ ) {
			item = source.Item( j );
			cfg.Keyboard.List.Add( item.Key, item.Flags, item.Command );
		}
		cfg.Save();
	}
}
```

## 매크로의 바로 가기 키

이 작업에는 매크로가 필요하지 않습니다. 매크로를 **내 매크로**에 추가하고 [바로 가기 키를 할당](../../howto/customize/usage_keyboard)하십시오.

## 참조

- [모든 바로 가기 키](../../cmd/all_keyboard_shortcuts)
- [설정을 백업, 이동 또는 초기화하려면](../../howto/customize/config_backup)
