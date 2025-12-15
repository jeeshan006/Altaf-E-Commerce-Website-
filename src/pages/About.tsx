import { motion } from 'framer-motion';
import { Heart, Users, Award, Leaf } from 'lucide-react';
import Founder_Img from '../public/altaf.jpg'
import Digital_Creator from '../public/DP-removebg-preview.png'

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passion for Fashion',
      description:
        'We believe fashion is an expression of individuality. Our team curates collections that empower you to showcase your unique style.',
    },
    {
      icon: Users,
      title: 'Customer First',
      description:
        'Your satisfaction is our priority. We provide exceptional service and quality products that exceed expectations.',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description:
        'Every garment is carefully selected for its quality, craftsmanship, and attention to detail. Only the best makes it to our collection.',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description:
        'We are committed to ethical and sustainable fashion practices, ensuring our impact on the planet is positive.',
    },
  ];

  const team = [
    {
      name: 'Altaf Ahmad',
      role: 'Founder & CEO',
      image: Founder_Img,
    },
    {
      name: 'Mohd Jeeshan',
      role: 'Creative Director',
      image: Digital_Creator,
    },
    {
      name: 'Emma Williams',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const stats = [
    { number: '10K+', label: 'Happy Customers' },
    { number: '500+', label: 'Products' },
    { number: '50+', label: 'Brands' },
    { number: '99%', label: 'Satisfaction Rate' },
  ];

  return (
    <div className="bg-white">
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">About ALTAF GARMENTS</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We are more than just a fashion retailer. We are a community of style enthusiasts
              dedicated to bringing you the finest garments that celebrate your individuality and
              elevate your everyday moments.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Founded in 2016, our garments journey began with a simple dream — to make quality, stylish, and affordable clothing accessible to everyone.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Our Story"
                className="rounded-2xl shadow-xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-gray-700 leading-relaxed">
               What started as a small local shop has grown into a trusted name for fashion lovers who value comfort, craftsmanship, and modern style. From everyday essentials to trend-inspired outfits, we carefully curate each piece to meet the changing needs of our customers.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We partner with ethical manufacturers and sustainable brands to bring you collections
                We believe clothing is more than just fabric — it’s an expression of confidence, culture, and personality. Every garment we offer reflects our commitment to quality, durability, and timeless design.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With a deep understanding of fabrics and fashion trends, <span className='text-black-900 font-bold'>Altaf Ahmad</span> started this shop in 2016 with the goal of creating a place where people could find garments they love at prices they trust. His passion for quality clothing and dedication to customers continues to guide our brand today.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-gray-900 text-white rounded-full flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              The passionate people behind LUXE
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
