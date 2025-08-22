import React, {ReactNode} from 'react';
import {
  Modal,
  ModalProps,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../constants/Colors';
import DummyText from '../Dummy/DummyText';
import HtmlView from '../HtmlView';
import IconQuiz from '../../assets/icons/ic_quiz.svg';
import IconCancel from '../../assets/icons/ic_cancel_quiz.svg';
import IconSubmit from '../../assets/icons/ic_submit.svg';
import HTMLView from 'react-native-htmlview';
import {removeWhitespace} from '../../utils';
import FontSizes from '../../constants/FontSizes';

type CommonModalProps = {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  title: string | ReactNode;
  description?: string | null;
  buttonCancelText?: string;
  buttonOkText?: string;
  onCancel?: () => void;
  onOk?: () => void;
  isShowCancelButton?: boolean;
  showDescription?: boolean;
  isFetchingQuiz?: boolean;
  type?: 'start' | 'cancel' | 'submit';
} & Omit<ModalProps, 'visible'>;

const CommonModal = ({
  visible,
  setVisible,
  title,
  description,
  buttonCancelText = 'Cancel',
  buttonOkText = 'OK',
  onCancel,
  onOk,
  isShowCancelButton = true,
  showDescription = true,
  isFetchingQuiz,
  type,
}: CommonModalProps) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        setVisible(false);
      }}>
      <View style={styles.modalBackground}>
        <View style={styles.modalView}>
          {type === 'start' && <IconQuiz width={64} height={64} />}
          {type === 'cancel' && <IconCancel width={64} height={64} />}
          {type === 'submit' && <IconSubmit width={64} height={64} />}

          {title ? (
            <Text style={styles.modalText}>{title}</Text>
          ) : (
            <View style={{width: '30%', alignSelf: 'center'}}>
              <DummyText />
            </View>
          )}

          {showDescription && (
            <>
              {isFetchingQuiz ? (
                <View style={{width: '100%', gap: 8}}>
                  {Array(5)
                    .fill(null)
                    .map((_, index) => (
                      <DummyText key={index} />
                    ))}
                </View>
              ) : (
                <>
                  {description && (
                    <HTMLView
                      value={removeWhitespace(description)}
                      stylesheet={styles}
                    />
                  )}
                </>
              )}
            </>
          )}

          <View style={{flexDirection: 'row', gap: 16, marginTop: 8}}>
            {isShowCancelButton && (
              <TouchableOpacity
                style={[styles.button, styles.buttonCancel]}
                onPress={() => {
                  setVisible(false);
                  if (onCancel) onCancel();
                }}>
                <Text style={styles.textCancel}>{buttonCancelText}</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.button, styles.buttonOk]}
              onPress={() => {
                if (onOk) onOk();
                setVisible(false);
              }}>
              <Text style={styles.textStyle}>{buttonOkText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    flexDirection: 'column',
    gap: 12,
    width: '80%',
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  modalText: {
    textAlign: 'center',
    fontSize: FontSizes.medium,
    fontWeight: '700',
    color: Colors.black,
  },
  button: {
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    elevation: 2,
    minWidth: 90,
    flex: 1,
  },
  buttonCancel: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  buttonOk: {
    backgroundColor: Colors.primary,
  },
  textCancel: {
    color: Colors.primary,
    textAlign: 'center',
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },
  textStyle: {
    color: Colors.white,
    textAlign: 'center',
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },
  p: {
    color: '#494949',
    textAlign: 'center',
    fontSize: FontSizes.small,
  },
});

export default CommonModal;
