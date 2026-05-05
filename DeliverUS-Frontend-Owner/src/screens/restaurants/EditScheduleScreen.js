import React, { useEffect, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, View } from 'react-native'
// import { MaterialCommunityIcons } from '@expo/vector-icons'
import InputItem from '../../components/InputItem'
import TextRegular from '../../components/TextRegular'
import * as GlobalStyles from '../../styles/GlobalStyles'
import { showMessage } from 'react-native-flash-message'
import * as yup from 'yup'
import { Formik } from 'formik'
// import TextError from '../../components/TextError'
// import { buildInitialValues } from '../Helper'
// import { updateSchedule } from '../../api/RestaurantEndpoints'

export default function EditScheduleScreen ({ navigation, route }) {
  // ESTADO PARA GUARDAR LOS DATOS DEL HORARIO
  const [initailValues, setInitialValues] = useState({ startTime: null, endTime: null })

  const validationSchema = yup.object().shape({
    startTime: yup.string().required('La hora de inicio es requerida')
      .matches(/^\d{2}:\d{2}:\d{2}$/, 'El formato de la hora tiene que ser HH:mm:ss'),
    endTime: yup.string().required('La hora de fin es requerida')
      .matches(/^\d{2}:\d{2}:\d{2}$/, 'El formato de la hora tiene que ser HH:mm:ss')
  })

  useEffect(() => {
    const schedule = route.params?.schedule
    if (schedule) {
      setInitialValues({
        startTime: schedule.startTime,
        endTime: schedule.endTime
      })
    }
  }, [route])

  // FUNCION PARA ACTUALIZAR EL HORARIO
  const updateSchedule = async (values) => {
    try {
      await updateSchedule(route.params.id, values)
      showMessage({
        message: 'Horario actualizado correctamente',
        type: 'success',
        style: GlobalStyles.flashStyle,
        titleStyle: GlobalStyles.flashTextStyle
      })
      navigation.navigate('RestaurantDetailScreen', { id: route.params.restaurantId })
    } catch (error) {
      showMessage({
        message: 'Error al actualizar el horario',
        type: 'error',
        style: GlobalStyles.flashStyle,
        titleStyle: GlobalStyles.flashTextStyle
      })
    }
  }

  return (
    <>
      <Formik
        validationSchema={validationSchema}
        enableReinitialize
        initialValues={initailValues}
        onSubmit={updateSchedule}
      >
        {({ handleSubmit }) => (
          <ScrollView>
            <View style = {{ alignItems: 'center' }}></View>
              <View style= {{ width: '60%' }} ></View>
                <InputItem name='startTime' label='Hora de inicio (HH:mm:ss)' />
                <InputItem name='endTime' label='Hora de fin (HH:mm:ss)' />

                <Pressable style = {[styles.button, { backgroundColor: GlobalStyles.brandPrimary }]}
                  onPress={handleSubmit}>
                    <TextRegular textStyle = {styles.text}>
                      Actualizar Horario
                    </TextRegular>
                </Pressable>
          </ScrollView>
        )}
      </Formik>
    </>
  )
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    height: 40,
    padding: 10,
    width: '100%',
    marginTop: 20,
    marginBottom: 20
  },
  text: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginLeft: 5

  }
})
